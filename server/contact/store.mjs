// Leads, sessions and visit events on disk. Zero dependencies, one folder (DATA_DIR), files readable by this user only.
//   leads.json               every lead with its history (kept in memory, written atomically)
//   backup/leads-<day>.json  one copy a day, the last 14 are kept
//   events/<day>.jsonl       one line per visit event; deleted after 365 days
//   salt.json                today's random salt for visitor ids; replaced every day, so ids cannot be linked across days
//   sessions.json            hashes of CRM session tokens
import { mkdirSync, readFileSync, writeFileSync, renameSync, appendFileSync, existsSync, readdirSync, unlinkSync, statSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { createHash, randomBytes } from "node:crypto";

const DAY = 86400_000;
const EVENTS_KEEP = 365, BACKUPS_KEEP = 14, EVENTS_MAX = 4 * 1024 * 1024;

export function openStore(dir, tzHours = 5) {
  for (const d of [dir, join(dir, "events"), join(dir, "backup")]) mkdirSync(d, { recursive: true, mode: 0o700 });
  const file = (n) => join(dir, n);
  const load = (n, fallback) => {
    if (!existsSync(file(n))) return fallback;
    return JSON.parse(readFileSync(file(n), "utf8")); // a damaged file must stop the start, not be overwritten with nothing
  };
  const save = (n, data) => {
    const tmp = file(n) + ".tmp";
    writeFileSync(tmp, JSON.stringify(data), { mode: 0o600 });
    renameSync(tmp, file(n));
  };
  const dayOf = (t = Date.now()) => new Date(t + tzHours * 3600_000).toISOString().slice(0, 10);

  /* leads */
  const leads = new Map(load("leads.json", []).map((l) => [l.id, l]));
  const saveLeads = () => save("leads.json", [...leads.values()]);
  const newId = () => { let id; do id = randomBytes(6).toString("base64url").replace(/[-_]/g, "x"); while (leads.has(id)); return id; };

  /* CRM sessions: only the hash of a token is stored */
  let sessions = load("sessions.json", {});
  const sha = (x) => createHash("sha256").update(x).digest("hex");
  const addSession = (days) => {
    const token = randomBytes(32).toString("base64url");
    sessions[sha(token)] = Date.now() + days * DAY;
    save("sessions.json", sessions);
    return token;
  };
  const hasSession = (token) => Boolean(token) && (sessions[sha(token)] || 0) > Date.now();
  const dropSession = (token) => { delete sessions[sha(token)]; save("sessions.json", sessions); };

  /* visitor id: hash(daily salt + address + browser). The address itself is never written anywhere. */
  let salt = load("salt.json", { day: "", salt: "" });
  const visitor = (ip, ua) => {
    const day = dayOf();
    if (salt.day !== day) { salt = { day, salt: randomBytes(24).toString("hex") }; save("salt.json", salt); }
    return createHash("sha256").update(`${salt.salt}|${ip}|${ua}`).digest("base64url").slice(0, 14);
  };

  /* events */
  const eventFile = (day) => join(dir, "events", `${day}.jsonl`);
  let size = { day: "", bytes: 0 };
  const addEvents = (list) => {
    if (!list.length) return;
    const day = dayOf(), text = list.map((e) => JSON.stringify(e)).join("\n") + "\n";
    if (size.day !== day) size = { day, bytes: existsSync(eventFile(day)) ? statSync(eventFile(day)).size : 0 };
    if (size.bytes + text.length > EVENTS_MAX) return; // a flood must not fill the disk
    size.bytes += text.length;
    appendFileSync(eventFile(day), text, { mode: 0o600 });
  };
  const readDay = (day) => {
    if (!/^\d{4}-\d\d-\d\d$/.test(day) || !existsSync(eventFile(day))) return [];
    const out = [];
    for (const line of readFileSync(eventFile(day), "utf8").split("\n")) if (line) try { out.push(JSON.parse(line)); } catch { /* a half-written last line */ }
    return out;
  };
  const forgetVisitor = (day, v) => {
    if (!v || !/^\d{4}-\d\d-\d\d$/.test(day) || !existsSync(eventFile(day))) return;
    writeFileSync(eventFile(day), readDay(day).filter((e) => e.v !== v).map((e) => JSON.stringify(e) + "\n").join(""), { mode: 0o600 });
    size.day = "";
  };

  /* once a day: a copy of the leads, old copies, old events and dead sessions go */
  let cleaned = "";
  const daily = () => {
    const day = dayOf();
    if (cleaned === day) return;
    cleaned = day;
    if (existsSync(file("leads.json"))) copyFileSync(file("leads.json"), join(dir, "backup", `leads-${day}.json`));
    for (const n of readdirSync(join(dir, "backup")).filter((x) => /^leads-.*\.json$/.test(x)).sort().slice(0, -BACKUPS_KEEP)) unlinkSync(join(dir, "backup", n));
    const oldest = dayOf(Date.now() - EVENTS_KEEP * DAY);
    for (const n of readdirSync(join(dir, "events"))) if (/^\d{4}-\d\d-\d\d\.jsonl$/.test(n) && n.slice(0, 10) < oldest) unlinkSync(join(dir, "events", n));
    const alive = Object.fromEntries(Object.entries(sessions).filter(([, t]) => t > Date.now()));
    if (Object.keys(alive).length !== Object.keys(sessions).length) { sessions = alive; save("sessions.json", sessions); }
  };

  return { leads, saveLeads, newId, addSession, hasSession, dropSession, visitor, addEvents, readDay, forgetVisitor, dayOf, daily };
}
