// The studio's small back office. Zero dependencies (Node 18+), one process behind Caddy:
//   mirelli.eu and <demo>.mirelli.eu   POST /api/lead (contact form), POST /api/e (visit statistics), POST /api/contact (old form)
//   crm.mirelli.eu                     the CRM itself (page in crm/, data under /crm-api/)
//   127.0.0.1 only                     POST /internal/lead (requests collected by the Telegram bot)
// Config comes from server/contact/.env (see .env.example). Data lives in DATA_DIR, outside git and outside the releases.
import http from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, timingSafeEqual } from "node:crypto";
import { openStore } from "./store.mjs";
import { WAYS, readContact, findContacts } from "./contacts.mjs";
import { makeNotifier, NEED } from "./notify.mjs";
import { isBot, deviceOf, cleanPath, readBatch, placeOf, trailOf, summary } from "./visits.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const envFile = join(here, ".env");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/.exec(line);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}
const env = process.env;
const PORT = Number(env.PORT || 8787), HOST = env.HOST || "127.0.0.1";
const DOMAIN = env.BASE_DOMAIN || "mirelli.eu";
const CRM = (env.CRM_URL || `https://crm.${DOMAIN}`).replace(/\/$/, "");
const PASSWORD = env.CRM_PASSWORD || "";
const TZ = Number(env.TZ_HOURS || 5); // Kazakhstan: the day in the statistics starts at local midnight
const ORIGINS = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
const store = openStore(env.DATA_DIR || join(here, "data"), TZ);
const tell = makeNotifier({ api: (env.TELEGRAM_API || "https://api.telegram.org").replace(/\/$/, ""), token: env.TELEGRAM_BOT_TOKEN || "", chat: env.TELEGRAM_CHAT_ID || "", crm: CRM });
const LANGS = ["en", "ru", "kk", "de", "fr", "sk", "cs"];
const STATUS = ["new", "work", "won", "lost", "spam"];

/* small helpers */
const clean = (s, max) => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
const send = (res, code, obj, headers = {}) => { res.writeHead(code, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }); res.end(JSON.stringify(obj)); };
// Caddy adds the real address last; anything before it was sent by the client and proves nothing.
const ipOf = (req) => String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",").pop().trim();
const hostOf = (req) => {
  // Some old browsers leave Origin out of same-site requests; the page address says the same.
  const o = String(req.headers.origin || (/^https:\/\/[^/]+/.exec(String(req.headers.referer || "")) || [""])[0]);
  const m = new RegExp(`^https://(?:([a-z0-9-]+)\\.)?${DOMAIN.replace(/\./g, "\\.")}$`).exec(o);
  if (m) return { ok: true, demo: m[1] && m[1] !== "www" ? m[1] : "" };
  return { ok: ORIGINS.includes(o), demo: "" };
};
async function readBody(req, max) {
  const chunks = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > max) throw Object.assign(new Error("size"), { code: 413 }); chunks.push(c); }
  try { const b = JSON.parse(Buffer.concat(chunks).toString("utf8")); if (b && typeof b === "object") return b; } catch { /* below */ }
  throw Object.assign(new Error("json"), { code: 400 });
}
// Sliding window per key. IPv6 clients own a whole /64, so that is the key.
const windows = new Map();
function within(kind, ip, limit, ms) {
  const key = kind + "|" + (ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip), now = Date.now();
  const list = (windows.get(key) || []).filter((t) => now - t < ms);
  if (list.length >= limit) { windows.set(key, list); return false; }
  list.push(now); windows.set(key, list);
  return true;
}
setInterval(() => { const now = Date.now(); for (const [k, l] of windows) if (!l.length || now - l[l.length - 1] > 3600_000) windows.delete(k); }, 600_000).unref();

/* leads */
// The same person writing again continues the same card instead of adding a second one.
const same = (a, b) => (a.phone && a.phone === b.phone) || (a.tg && b.tg && a.tg.toLowerCase() === b.tg.toLowerCase()) || (a.email && a.email === b.email) || (a.chat && a.chat === b.chat);
function addLead(data, { quiet = false, soft = false } = {}) { // soft: a question in the bot fills the gaps, but does not replace the contact the person left
  const now = Date.now();
  const old = data.status === "spam" ? null : [...store.leads.values()].find((l) => l.status !== "spam" && same(l, data));
  const text = [data.need && NEED[data.need] ? `Нужно: ${NEED[data.need]}` : "", data.brand ? `Бизнес: ${data.brand}` : "", data.msg].filter(Boolean).join("\n");
  let lead;
  if (old) {
    lead = old;
    for (const k of ["name", "need", "brand", "extra", "demo", "phone", "tg", "email", "chat", "place", "from", "lang", "visitor", "day", "page"]) if (data[k] && !(soft && lead[k])) lead[k] = data[k];
    if (!soft) { lead.how = data.how || lead.how; lead.contact = data.contact || lead.contact; }
    lead.msg = data.msg || lead.msg;
    if (lead.status === "lost" || lead.status === "won") lead.status = "new";
    lead.seen = false; lead.upd = now;
    lead.log.push({ t: now, k: "in", x: text || "Написал ещё раз" });
  } else {
    lead = { id: store.newId(), t: now, upd: now, day: store.dayOf(now), status: "new", seen: false, sum: "", remind: 0, src: "site", ...data, log: [{ t: now, k: "in", x: text || "Оставил контакт" }] };
    store.leads.set(lead.id, lead);
  }
  store.saveLeads();
  if (!quiet && lead.status !== "spam") tell.lead(lead, lead.visitor ? trailOf(store.readDay(lead.day), lead.visitor) : [], Boolean(old));
  return lead;
}

async function postLead(req, res, legacy) {
  const from = hostOf(req);
  if (!from.ok) return send(res, 403, { error: "origin" });
  const b = await readBody(req, 8 * 1024), ip = ipOf(req), ua = String(req.headers["user-agent"] || "");
  const lang = LANGS.includes(b.lang) ? b.lang : "en";
  const how = legacy ? "email" : WAYS.includes(b.how) ? b.how : "whatsapp";
  const raw = clean(legacy ? b.email : b.contact, 120);
  const found = readContact(how, raw, lang);
  if (!found) return send(res, 400, { error: "contact" });
  if (!within("lead", ip, 4, 600_000) || !within("lead1h", ip, 12, 3600_000) || !within("leads", "all", 60, 3600_000)) return send(res, 429, { error: "rate" });
  // A filled hidden field or an instant submit is almost surely a script. It is kept aside, not lost: status "spam".
  const spam = Boolean(clean(b.website, 50)) || Number(b.took) < 1500;
  const lead = addLead({
    name: clean(b.name, 80), how, contact: raw, ...found,
    need: NEED[b.need] ? b.need : "", msg: clean(legacy ? b.message : b.msg, 3000), brand: clean(b.brand, 60), extra: clean(b.extra, 200),
    demo: from.demo || clean(b.demo, 30), page: cleanPath(b.page), lang, device: deviceOf(ua),
    place: placeOf(clean(b.z, 40)), from: clean(b.u || b.r, 80), visitor: store.visitor(ip, ua), ...(spam ? { status: "spam" } : {}),
  });
  return send(res, 200, { ok: true, id: lead.id });
}

async function postEvents(req, res) {
  const from = hostOf(req), ua = String(req.headers["user-agent"] || ""), body = await readBody(req, 4 * 1024);
  if (from.ok && !isBot(ua) && within("ev", ipOf(req), 90, 60_000)) store.addEvents(readBatch(body, { host: from.demo, ua, visitor: store.visitor(ipOf(req), ua) }));
  res.writeHead(204, { "cache-control": "no-store" });
  return res.end();
}

// The bot on the same machine sends what it collected. Caddy always adds x-forwarded-for, so anything from outside is refused.
async function postInternal(req, res) {
  if (req.headers["x-forwarded-for"] || !/^(::ffff:)?127\.|^::1$/.test(req.socket.remoteAddress || "")) return send(res, 404, { error: "not_found" });
  const b = await readBody(req, 16 * 1024), lang = LANGS.includes(b.lang) ? b.lang : "en";
  const user = clean(b.username, 40), chat = clean(b.chat, 20);
  if (!chat) return send(res, 400, { error: "chat" });
  const known = b.lead && store.leads.get(clean(b.lead, 20));
  if (known) { // opened the bot from the "request sent" screen: the card gets the Telegram name
    known.chat = chat; if (user && !known.tg) known.tg = user;
    known.log.push({ t: Date.now(), k: "sys", x: "Открыл Telegram-бота" });
    store.saveLeads();
    return send(res, 200, { ok: true, id: known.id });
  }
  const found = findContacts(b.contact || "", lang);
  const lead = addLead({
    name: clean(b.name, 80), how: "telegram", contact: clean(b.contact, 120) || (user ? "@" + user : "чат с ботом"), src: "bot",
    ...found, ...(user ? { tg: user } : {}), chat, lang, msg: clean(b.text, 3000), demo: clean(b.demo, 30), from: "Telegram-бот",
  }, { quiet: true, soft: !b.contact }); // the bot itself already wrote to the owner
  return send(res, 200, { ok: true, id: lead.id });
}

/* CRM */
const FILES = Object.fromEntries([["/", "index.html", "text/html; charset=utf-8"], ["/app.js", "app.js", "text/javascript; charset=utf-8"], ["/app.css", "app.css", "text/css; charset=utf-8"], ["/icon.png", "icon.png", "image/png"], ["/manifest.json", "manifest.json", "application/manifest+json"]]
  .map(([url, name, type]) => [url, { body: existsSync(join(here, "crm", name)) ? readFileSync(join(here, "crm", name)) : "", type }]));
const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
const cookie = (req) => (/(?:^|;\s*)crm=([\w-]+)/.exec(req.headers.cookie || "") || [])[1] || "";
const equal = (a, b) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
const daysBack = (n) => Array.from({ length: n }, (_, i) => store.dayOf(Date.now() - (n - 1 - i) * 86400_000));
const card = (l) => ({ ...l, log: undefined, chat: undefined, visitor: undefined, count: l.log.length });

function csv() {
  // A cell that starts like a formula is quoted, so a spreadsheet never runs what a visitor typed.
  const cell = (x) => { let s = String(x ?? ""); if (/^[=@\t\r-]|^\+(?!\d)/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const S = { new: "Новая", work: "В работе", won: "Клиент", lost: "Отказ", spam: "Спам" };
  const rows = [["Дата", "Статус", "Имя", "Контакт", "Телефон", "Telegram", "Почта", "Нужно", "Бизнес", "Сообщение", "Сумма", "Источник", "Страна", "Заметки"]];
  for (const l of [...store.leads.values()].sort((a, b) => b.t - a.t)) rows.push([new Date(l.t + TZ * 3600_000).toISOString().slice(0, 16).replace("T", " "), S[l.status], l.name, l.contact, l.phone, l.tg, l.email, NEED[l.need] || "", l.brand, l.msg, l.sum, l.demo ? `демо ${l.demo}` : l.page || l.from, l.place, l.log.filter((x) => x.k === "note").map((x) => x.x).join(" | ")]);
  return "\ufeff" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
}

async function crm(req, res, path) {
  const api = path.replace("/crm-api", "");
  if (api === "/login" && req.method === "POST") {
    if (!PASSWORD) return send(res, 503, { error: "no_password" });
    if (!within("login", ipOf(req), 8, 900_000) || !within("logins", "all", 60, 3600_000)) return send(res, 429, { error: "rate" });
    const b = await readBody(req, 2048);
    if (!equal(String(b.password || ""), PASSWORD)) return send(res, 401, { error: "password" });
    const token = store.addSession(60);
    return send(res, 200, { ok: true }, { "set-cookie": `crm=${token}; Path=/; Max-Age=${60 * 86400}; HttpOnly; Secure; SameSite=Strict` });
  }
  const token = cookie(req);
  if (!store.hasSession(token)) return send(res, 401, { error: "login" });
  // Changes need a header that another site cannot send without asking first.
  if (req.method === "POST" && req.headers["x-crm"] !== "1") return send(res, 403, { error: "header" });
  if (api === "/logout" && req.method === "POST") { store.dropSession(token); return send(res, 200, { ok: true }, { "set-cookie": "crm=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict" }); }

  if (api === "/leads" && req.method === "GET") {
    // The owner's own visits are not visitors: whoever is signed in here is left out of today's statistics.
    const me = store.visitor(ipOf(req), String(req.headers["user-agent"] || ""));
    if (!own.has(store.dayOf() + me)) { own.add(store.dayOf() + me); store.addEvents([{ t: Date.now(), v: me, h: "", p: "/", e: "own" }]); }
    return send(res, 200, { now: Date.now(), telegram: tell.ready, leads: [...store.leads.values()].sort((a, b) => b.upd - a.upd).map(card) });
  }
  if (api === "/leads" && req.method === "POST") {
    const b = await readBody(req, 8192), how = WAYS.includes(b.how) ? b.how : "whatsapp", contact = clean(b.contact, 120);
    const found = readContact(how, contact, "ru");
    if (!found) return send(res, 400, { error: "contact" });
    const lead = addLead({ name: clean(b.name, 80), how, contact, ...found, need: NEED[b.need] ? b.need : "", msg: clean(b.msg, 3000), src: "manual", lang: "ru", from: "добавлено вручную" }, { quiet: true });
    lead.seen = true; store.saveLeads();
    return send(res, 200, { id: lead.id });
  }
  if (api === "/stats" && req.method === "GET") {
    const n = [1, 7, 30, 90].includes(Number(new URL(req.url, "http://x").searchParams.get("days"))) ? Number(new URL(req.url, "http://x").searchParams.get("days")) : 7;
    const all = [...store.leads.values()];
    const now = summary(daysBack(n), store.readDay, all);
    const before = summary(daysBack(n * 2).slice(0, n), store.readDay, all);
    return send(res, 200, { ...now, before: { visitors: before.visitors, visits: before.visits, avg: before.avg, leads: before.leads } });
  }
  if (api === "/export.csv" && req.method === "GET") { res.writeHead(200, { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="leads-${store.dayOf()}.csv"`, "cache-control": "no-store" }); return res.end(csv()); }

  const m = /^\/leads\/([\w-]{4,20})(\/delete)?$/.exec(api), lead = m && store.leads.get(m[1]);
  if (!lead) return send(res, 404, { error: "not_found" });
  if (req.method === "GET") {
    if (!lead.seen) { lead.seen = true; store.saveLeads(); }
    return send(res, 200, { ...card(lead), log: lead.log, bot: Boolean(lead.chat), trail: lead.visitor ? trailOf(store.readDay(lead.day), lead.visitor) : [] });
  }
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (m[2]) { store.forgetVisitor(lead.day, lead.visitor); store.leads.delete(lead.id); store.saveLeads(); return send(res, 200, { ok: true }); }
  const b = await readBody(req, 8192), now = Date.now();
  if (STATUS.includes(b.status) && b.status !== lead.status) { lead.log.push({ t: now, k: "status", x: b.status }); lead.status = b.status; }
  if (typeof b.name === "string") lead.name = clean(b.name, 80);
  if (typeof b.sum === "string") lead.sum = clean(b.sum, 40);
  if (typeof b.remind === "number") lead.remind = b.remind > now ? Math.min(b.remind, now + 400 * 86400_000) : 0;
  if (clean(b.note, 2000)) lead.log.push({ t: now, k: "note", x: clean(b.note, 2000) });
  lead.upd = now; store.saveLeads();
  return send(res, 200, { ...card(lead), log: lead.log, bot: Boolean(lead.chat) });
}
const own = new Set();

const server = http.createServer((req, res) => {
  const path = (req.url || "/").split("?")[0];
  const run = async () => {
    if (path === "/api/lead" || path === "/api/contact") return req.method === "POST" ? postLead(req, res, path === "/api/contact") : send(res, 405, { error: "method" });
    if (path === "/api/e") return req.method === "POST" ? postEvents(req, res) : send(res, 405, { error: "method" });
    if (path === "/api/contact/health") return send(res, 200, { ok: true, configured: tell.ready, crm: Boolean(PASSWORD), sent: tell.stat.sent, failed: tell.stat.failed });
    if (path === "/internal/lead" && req.method === "POST") return postInternal(req, res);
    if (path.startsWith("/crm-api/")) return crm(req, res, path);
    const f = req.method === "GET" && Object.hasOwn(FILES, path) ? FILES[path] : null;
    if (!f || !f.body) return send(res, 404, { error: "not_found" });
    res.writeHead(200, { "content-type": f.type, "cache-control": "no-cache", "content-security-policy": CSP, "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer" });
    res.end(f.body);
  };
  run().catch((e) => {
    if (!e.code || e.code >= 500) console.error("request failed:", e.message);
    if (!res.headersSent) send(res, e.code === 413 || e.code === 400 ? e.code : 500, { error: e.code ? e.message : "server" });
  });
});
server.requestTimeout = 20_000;

/* every minute: due reminders and once a day the housekeeping */
function minute() {
  try {
    const now = Date.now(); let changed = false;
    for (const l of store.leads.values()) if (l.remind && l.remind <= now) { l.remind = 0; l.seen = false; l.upd = now; l.log.push({ t: now, k: "sys", x: "Напоминание" }); changed = true; tell.remind(l); }
    if (changed) store.saveLeads();
    store.daily();
  } catch (e) { console.error("minute:", e.message); }
}
minute();
setInterval(minute, 60_000).unref();

server.listen(PORT, HOST, () => console.log(`contact and CRM on ${HOST}:${PORT} (telegram ${tell.ready ? "ready" : "NOT configured"}, CRM password ${PASSWORD ? "set" : "NOT set"})`));
