// node --test server/contact/test.mjs: runs the real process against a fake Telegram and a temporary data folder.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { phoneOf, telegramOf, readContact, findContacts } from "./contacts.mjs";

const here = dirname(fileURLToPath(import.meta.url)), dir = mkdtempSync(join(tmpdir(), "crm-test-"));
const PORT = 18787, TG = 18788, base = `http://127.0.0.1:${PORT}`;
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) Mobile Safari", messages = [];
let child, tg, jar = "";
const start = () => new Promise((ok) => {
  child = spawn(process.execPath, [join(here, "index.mjs")], { env: { PATH: process.env.PATH, PORT, DATA_DIR: dir, CRM_PASSWORD: "right horse", TELEGRAM_BOT_TOKEN: "t", TELEGRAM_CHAT_ID: "1", TELEGRAM_API: `http://127.0.0.1:${TG}` } });
  child.stdout.on("data", (d) => String(d).includes("CRM on") && ok());
  child.stderr.on("data", (d) => console.error(String(d)));
});
const stop = () => new Promise((ok) => { child.once("exit", ok); child.kill(); });
before(async () => {
  tg = http.createServer(async (req, res) => { let b = ""; for await (const c of req) b += c; messages.push(JSON.parse(b)); res.end("{}"); }).listen(TG, "127.0.0.1");
  await start();
});
after(async () => { await stop(); tg.close(); rmSync(dir, { recursive: true }); });

const post = (path, body, { ip = "203.0.113.5", origin = "https://mirelli.eu", ...h } = {}) => fetch(base + path, { method: "POST", headers: { "content-type": "application/json", origin, "x-forwarded-for": ip, "user-agent": UA, ...h }, body: typeof body === "string" ? body : JSON.stringify(body) });
const crm = (path, body) => fetch(base + "/crm-api" + path, { method: body ? "POST" : "GET", headers: { cookie: jar, "x-crm": "1", "user-agent": "Desktop Owner", "x-forwarded-for": "198.51.100.9" }, body: body && JSON.stringify(body) });
const lead = (x) => ({ how: "whatsapp", contact: "8 701 555 12 34", name: "Айгерим", need: "booking", lang: "ru", page: "/ru/price/", took: 9000, ...x });

test("contacts are understood", () => {
  assert.equal(phoneOf("8 (701) 555-12-34", "ru"), "77015551234");
  assert.equal(phoneOf("701 555 12 34", "kk"), "77015551234");
  assert.equal(phoneOf("+421 905 123 456", "sk"), "421905123456");
  assert.equal(phoneOf("0905 123 456", "sk"), "421905123456");
  assert.equal(phoneOf("12345", "ru"), "");
  assert.equal(telegramOf("https://t.me/some_name"), "some_name");
  assert.equal(telegramOf("@ab"), "");
  assert.deepEqual(readContact("telegram", "+7 701 555 12 34", "ru"), { phone: "77015551234" });
  assert.equal(readContact("email", "a@b", "ru"), null);
  assert.deepEqual(findContacts("пишите @good_name или +7 701 555 12 34", "ru"), { tg: "good_name", phone: "77015551234" });
});

test("visits, a lead with its journey, the CRM", async () => {
  await post("/api/e", { p: "/ru/", l: "ru", z: "Asia/Almaty", r: "www.google.com", ev: [["view"], ["time", 45]] });
  await post("/api/e", { p: "/", l: "ru", z: "Asia/Almaty", ev: [["view"], ["demo_start", "clinic"], ["time", 100], ["demo_done"]] }, { origin: "https://garage.mirelli.eu" });
  assert.equal((await post("/api/e", { p: "/", ev: [["view"]] }, { "user-agent": "Googlebot" })).status, 204);
  const r = await post("/api/lead", lead({ brand: "<b>Дента</b>" }), { origin: "https://garage.mirelli.eu" });
  assert.equal(r.status, 200);
  const { id } = await r.json();
  await new Promise((ok) => setTimeout(ok, 200));
  assert.equal(messages.length, 1);
  assert.match(messages[0].text, /&lt;b&gt;Дента/);
  assert.match(messages[0].text, /демо garage 1 мин 40 с/);
  assert.equal(messages[0].reply_markup.inline_keyboard[0][0].url, "https://wa.me/77015551234");

  assert.equal((await crm("/leads")).status, 401);
  assert.equal((await post("/crm-api/login", { password: "wrong" })).status, 401);
  const inn = await post("/crm-api/login", { password: "right horse" });
  assert.match(inn.headers.get("set-cookie"), /HttpOnly; Secure; SameSite=Strict/);
  jar = inn.headers.get("set-cookie").split(";")[0];
  const list = await (await crm("/leads")).json();
  assert.equal(list.leads.length, 1);
  assert.equal(list.leads[0].place, "");
  const one = await (await crm("/leads/" + id)).json();
  assert.deepEqual(one.trail.map((s) => [s.h, s.sec]), [["", 45], ["garage", 100]]);
  assert.equal(one.visitor, undefined);

  // the same person again: one card, reopened
  await crm("/leads/" + id, { status: "lost", note: "не ответила" });
  await post("/api/lead", lead({ contact: "+7 701 555-12-34", msg: "Я передумала" }));
  const again = await (await crm("/leads")).json();
  assert.equal(again.leads.length, 1);
  assert.equal(again.leads[0].status, "new");

  const st = await (await crm("/stats?days=7")).json();
  assert.equal(st.visitors, 1);
  assert.deepEqual(st.funnel, { visitors: 1, demo: 1, form: 0, lead: 1 });
  assert.deepEqual(st.places, [["Казахстан", 1]]);
  assert.equal(st.demos[0].done, 1);
  assert.equal(st.feed[0].lead, id);
  assert.match(await (await crm("/export.csv")).text(), /Айгерим/);
});

test("what must be refused", async () => {
  assert.equal((await post("/api/lead", lead(), { origin: "https://evil.example" })).status, 403);
  assert.equal((await post("/api/lead", lead(), { origin: "https://mirelli.eu.evil.example" })).status, 403);
  assert.equal((await post("/api/lead", lead({ contact: "нет" }), { ip: "203.0.113.20" })).status, 400);
  assert.equal((await post("/api/lead", "{", { ip: "203.0.113.20" })).status, 400);
  assert.equal((await post("/api/lead", lead({ msg: "x".repeat(9000) }), { ip: "203.0.113.20" })).status, 413);
  assert.equal((await post("/internal/lead", { chat: "5", name: "x" })).status, 404);
  const n = messages.length;
  const bot = await post("/api/lead", lead({ contact: "+7 700 000 00 01", website: "http://spam" }), { ip: "203.0.113.21" });
  assert.equal(bot.status, 200);
  await new Promise((ok) => setTimeout(ok, 100));
  assert.equal(messages.length, n, "spam does not reach Telegram");
  assert.equal((await fetch(base + "/crm-api/leads", { method: "POST", headers: { cookie: jar }, body: "{}" })).status, 403);
  let last;
  for (let i = 0; i < 6; i++) last = await post("/api/lead", lead({ contact: "+7 700 111 00 0" + i }), { ip: "203.0.113.30" });
  assert.equal(last.status, 429);
  // An address made up by the client does not reset the limit: only the last one, added by Caddy, counts.
  assert.equal((await post("/api/lead", lead({ contact: "+7 700 111 00 09" }), { ip: "1.2.3.4, 203.0.113.30" })).status, 429);
});

test("the bot adds leads from inside the machine, and links a chat to a site lead", async () => {
  const inside = (b) => fetch(base + "/internal/lead", { method: "POST", body: JSON.stringify(b) }).then((r) => r.json());
  const a = await inside({ chat: "555", username: "aru_kz", name: "Ару", contact: "+7 702 000 11 22", text: "Нужен бот", lang: "ru" });
  const b = await inside({ chat: "555", username: "aru_kz", name: "Ару", text: "И сайт", lang: "ru" });
  assert.equal(a.id, b.id);
  const site = await (await post("/api/lead", lead({ contact: "+7 705 123 45 67" }), { ip: "203.0.113.40" })).json();
  const c = await inside({ chat: "777", username: "client_77", lead: site.id, lang: "ru" });
  assert.equal(c.id, site.id);
  assert.equal((await (await crm("/leads/" + site.id)).json()).tg, "client_77");
});

test("the owner is not counted, data survives a restart, deleting removes the visits too", async () => {
  await fetch(base + "/api/e", { method: "POST", headers: { origin: "https://mirelli.eu", "user-agent": "Desktop Owner", "x-forwarded-for": "198.51.100.9" }, body: JSON.stringify({ p: "/", ev: [["view"]] }) });
  const before = (await (await crm("/stats?days=1")).json()).visitors;
  const id = (await (await crm("/leads")).json()).leads.find((l) => l.phone === "77015551234").id;
  await stop(); await start();
  assert.equal((await crm("/leads/" + id)).status, 200, "still signed in, lead still there");
  await crm("/leads/" + id + "/delete", {});
  const after = await (await crm("/stats?days=1")).json();
  assert.equal(after.visitors, before - 1);
  assert.equal(statSync(join(dir, "leads.json")).mode & 0o77, 0, "only the owner can read the file");
  assert.ok(existsSync(join(dir, "backup")) && readdirSync(join(dir, "backup")).length);
  const raw = readdirSync(join(dir, "events")).map((f) => readFileSync(join(dir, "events", f), "utf8")).join("");
  assert.doesNotMatch(raw, /203\.0\.113|198\.51/, "no addresses on disk");
});

test("a due reminder goes to Telegram and login attempts are limited", async () => {
  const l = (await (await crm("/leads")).json()).leads[0];
  const set = await (await crm("/leads/" + l.id, { remind: Date.now() + 60_000 })).json();
  assert.ok(set.remind > Date.now());
  await stop();
  const file = join(dir, "leads.json"), all = JSON.parse(readFileSync(file, "utf8"));
  all.find((x) => x.id === l.id).remind = Date.now() - 1000;
  writeFileSync(file, JSON.stringify(all));
  await start();
  await new Promise((ok) => setTimeout(ok, 150));
  assert.match(messages[messages.length - 1].text, /Напоминание/);
  let s;
  for (let i = 0; i < 10; i++) s = (await post("/crm-api/login", { password: "x" }, { ip: "203.0.113.99" })).status;
  assert.equal(s, 429);
});
