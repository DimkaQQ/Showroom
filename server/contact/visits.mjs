// First-party visit statistics without cookies: what is accepted from a page, and how it is summed up for the CRM.
// An event line: { t: time, v: visitor of the day, h: demo id or "" for the site, p: path, e: event, s: seconds, x: detail,
// and on "view" also r: referring site, u: utm source, l: page language, z: time zone, d: device }
const NAMES = new Set(["view", "time", "demo_start", "demo_step", "demo_done", "calc", "form_open", "form_send", "form_fail", "wa", "tg", "mail", "call", "demo_open"]);
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp|telegram|curl|wget|python|monitor|scan|httpclient|java\//i;
const GAP = 30 * 60_000; // a pause this long starts a new visit

export const isBot = (ua) => !ua || BOT.test(ua);
export const deviceOf = (ua) => (/iPad|Tablet|Android(?!.*Mobile)/i.test(ua) ? "tablet" : /Mobi|iPhone|Android/i.test(ua) ? "phone" : "desktop");
const short = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, n);
export const cleanPath = (p) => { const s = short(p, 120).split(/[?#]/)[0]; return s.startsWith("/") ? s : "/"; };

export function readBatch(body, { host, ua, visitor, now = Date.now() }) {
  const out = [], list = Array.isArray(body.ev) ? body.ev.slice(0, 20) : [];
  const p = cleanPath(body.p);
  for (const row of list) {
    if (!Array.isArray(row) || !NAMES.has(row[0])) continue;
    const e = { t: now, v: visitor, h: host, p, e: row[0] };
    if (row[0] === "time") { e.s = Math.min(120, Math.max(0, Math.round(Number(row[1]) || 0))); if (!e.s) continue; }
    else if (row[1]) e.x = short(row[1], 60);
    if (row[0] === "view") {
      e.d = deviceOf(ua);
      const l = short(body.l, 5), z = short(body.z, 40), r = short(body.r, 80), u = short(body.u, 60);
      if (l) e.l = l;
      if (z) e.z = z;
      if (r) e.r = r;
      if (u) e.u = u;
    }
    out.push(e);
  }
  return out;
}

const KZ = ["Almaty", "Qyzylorda", "Aqtau", "Aqtobe", "Atyrau", "Oral", "Qostanay"];
const RU = ["Moscow", "Kaliningrad", "Samara", "Volgograd", "Saratov", "Kirov", "Astrakhan", "Ulyanovsk", "Yekaterinburg", "Omsk", "Novosibirsk", "Barnaul", "Tomsk", "Novokuznetsk", "Krasnoyarsk", "Irkutsk", "Chita", "Yakutsk", "Vladivostok", "Sakhalin", "Magadan", "Kamchatka"];
const PLACE = { Bratislava: "Словакия", Prague: "Чехия", Berlin: "Германия", Busingen: "Германия", Paris: "Франция", Vienna: "Австрия", Zurich: "Швейцария", Warsaw: "Польша", Budapest: "Венгрия", Kiev: "Украина", Kyiv: "Украина", Minsk: "Беларусь", London: "Великобритания", Tashkent: "Узбекистан", Samarkand: "Узбекистан", Bishkek: "Кыргызстан", Dushanbe: "Таджикистан", Ashgabat: "Туркменистан", Baku: "Азербайджан", Tbilisi: "Грузия", Yerevan: "Армения", Istanbul: "Турция", Dubai: "ОАЭ", Brussels: "Бельгия", Amsterdam: "Нидерланды", Madrid: "Испания", Rome: "Италия" };
export function placeOf(z) {
  if (!z) return "";
  const city = z.split("/").pop().replace(/_/g, " ");
  if (KZ.includes(city)) return "Казахстан";
  if (RU.includes(city)) return "Россия";
  return PLACE[city] || (z.startsWith("America/") ? "Америка, " : "") + city;
}

// The path one visitor took during one day: pages in order with seconds spent and what was done there.
export function trailOf(events, v) {
  const steps = [];
  for (const e of events) {
    if (e.v !== v || e.e === "own") continue;
    let last = steps[steps.length - 1];
    if (!last || last.h !== e.h || last.p !== e.p) {
      // A page left in the background reports its last seconds after the next page has opened.
      const back = e.e === "time" ? steps.slice().reverse().find((s) => s.h === e.h && s.p === e.p) : null;
      if (back) { back.sec += e.s; continue; }
      last = { t: e.t, h: e.h, p: e.p, sec: 0, acts: [] };
      steps.push(last);
    }
    if (e.e === "time") last.sec += e.s;
    else if (e.e !== "view") last.acts.push(e.x ? [e.e, e.x] : [e.e]);
  }
  return steps;
}

const bump = (map, key, by = 1) => map.set(key, (map.get(key) || 0) + by);
const top = (map, n = 12) => [...map].sort((a, b) => b[1] - a[1]).slice(0, n);

// days: ["2026-12-23", ...] oldest first; read(day) gives that day's events; leads are counted from the CRM itself.
export function summary(days, read, leads) {
  const perDay = [], pages = new Map(), demos = new Map(), sources = new Map(), places = new Map(), devices = new Map(), clicks = new Map();
  let visitors = 0, seconds = 0, visitCount = 0, sawDemo = 0, openedForm = 0;
  let visits = [];
  for (const day of days) {
    const events = read(day);
    const own = new Set(events.filter((e) => e.e === "own").map((e) => e.v));
    const byVisitor = new Map();
    for (const e of events) if (!own.has(e.v) && e.e !== "own") { if (!byVisitor.has(e.v)) byVisitor.set(e.v, []); byVisitor.get(e.v).push(e); }
    let real = 0;
    const dayVisits = [];
    for (const [v, list] of byVisitor) {
      const view = list.find((e) => e.e === "view");
      if (!view) continue;
      real++;
      const from = view.u || view.r || "";
      bump(sources, from);
      bump(places, placeOf(view.z));
      bump(devices, view.d);
      if (list.some((e) => e.h && e.e === "view")) sawDemo++;
      if (list.some((e) => e.e === "form_open")) openedForm++;
      for (const x of ["wa", "tg", "mail", "call"]) if (list.some((e) => e.e === x)) bump(clicks, x);
      // Split the day into visits at long pauses.
      const parts = [[]];
      for (const e of list) { const cur = parts[parts.length - 1]; if (cur.length && e.t - cur[cur.length - 1].t > GAP) parts.push([e]); else cur.push(e); }
      for (const part of parts) {
        const steps = trailOf(part, v);
        const sec = steps.reduce((a, s) => a + s.sec, 0);
        seconds += sec; visitCount++;
        dayVisits.push({ v, day, t: part[0].t, sec, place: placeOf(view.z), d: view.d, l: view.l || "", from, steps });
        for (const s of steps) {
          const map = s.h ? demos : pages, key = s.h || s.p.replace(/^\/(ru|kk|de|fr|sk|cs)(?=\/|$)/, "") || "/"; // one row per page, whatever its language
          const row = map.get(key) || { n: 0, sec: 0, done: 0 };
          row.n++; row.sec += s.sec;
          if (s.acts.some((a) => a[0] === "demo_done")) row.done++;
          map.set(key, row);
        }
      }
    }
    visitors += real;
    perDay.push({ day, visitors: real });
    visits = visits.concat(dayVisits.sort((a, b) => a.t - b.t)).slice(-80);
  }
  const inRange = leads.filter((l) => l.status !== "spam" && days.includes(l.day));
  for (const d of perDay) d.leads = inRange.filter((l) => l.day === d.day).length;
  const leadOf = new Map(inRange.filter((l) => l.visitor).map((l) => [l.day + l.visitor, l.id]));
  for (const x of visits) { const id = leadOf.get(x.day + x.v); if (id) x.lead = id; delete x.v; }
  const rows = (map) => [...map].sort((a, b) => b[1].n - a[1].n).slice(0, 14).map(([k, r]) => ({ k, n: r.n, avg: Math.round(r.sec / r.n), done: r.done }));
  return {
    visitors, visits: visitCount, avg: visitCount ? Math.round(seconds / visitCount) : 0, leads: inRange.length,
    perDay, funnel: { visitors, demo: sawDemo, form: openedForm, lead: inRange.filter((l) => l.src !== "manual").length },
    clicks: Object.fromEntries(clicks), pages: rows(pages), demos: rows(demos), sources: top(sources), places: top(places), devices: top(devices),
    feed: visits.reverse(),
  };
}
