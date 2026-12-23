// Messages to the owner's Telegram chat. Nothing here can fail a request: the lead is already saved when this runs.
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const WAY = { whatsapp: "WhatsApp", telegram: "Telegram", phone: "Звонок", email: "Почта" };
export const NEED = { site: "Сайт", bot: "Telegram-бот", booking: "Запись и заказы", system: "Система для бизнеса", integration: "Связать программы", unsure: "Пока не знает" };
export const mmss = (s) => (s < 60 ? `${s} с` : `${Math.floor(s / 60)} мин${s % 60 ? ` ${s % 60} с` : ""}`);
export const pageName = (s) => (s.h ? `демо ${s.h}` : s.p.replace(/^\/(ru|kk|de|fr|sk|cs)(?=\/|$)/, "").replace(/^\/$|^$/, "главная").replace(/^\/|\/$/g, ""));

export function makeNotifier({ api, token, chat, crm }) {
  const ready = Boolean(token && chat);
  const stat = { sent: 0, failed: 0 };
  async function send(text, buttons = []) {
    if (!ready) return false;
    try {
      const r = await fetch(`${api}/bot${token}/sendMessage`, {
        method: "POST", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({ chat_id: chat, text: text.slice(0, 3900), parse_mode: "HTML", disable_web_page_preview: true, reply_markup: { inline_keyboard: buttons } }),
      });
      if (!r.ok) throw new Error("telegram " + r.status);
      stat.sent++;
      return true;
    } catch (e) { stat.failed++; console.error("telegram failed:", e.message); return false; }
  }
  const buttons = (l) => {
    const row = [];
    if (l.phone) row.push({ text: "WhatsApp", url: `https://wa.me/${l.phone}` });
    if (l.tg) row.push({ text: "Telegram", url: `https://t.me/${l.tg}` });
    return [row, [{ text: "Открыть в CRM", url: `${crm}/#${l.id}` }]].filter((r) => r.length);
  };
  const lead = (l, trail = [], again = false) => {
    const seen = trail.filter((s) => s.sec > 2).slice(-8).map((s) => `${pageName(s)} ${mmss(s.sec)}`).join(", ");
    const lines = [
      `<b>${again ? "Снова написал клиент" : "Новая заявка"}</b>`, "",
      `<b>${esc(l.name || "Без имени")}</b>`,
      `${WAY[l.how] || "Контакт"}: <code>${esc(l.contact)}</code>`,
      l.need ? `Нужно: ${esc(NEED[l.need] || l.need)}` : "",
      l.brand ? `Бизнес: ${esc(l.brand)}` : "",
      l.demo ? `Из демо: ${esc(l.demo)}` : "",
      l.extra ? esc(l.extra) : "",
      l.msg ? `\n${esc(l.msg)}` : "",
      seen ? `\nСмотрел: ${esc(seen)}` : "",
      [l.place, l.from].filter(Boolean).length ? `Откуда: ${esc([l.place, l.from].filter(Boolean).join(", "))}` : "",
    ];
    return send(lines.filter((x, i) => x || i === 1).join("\n"), buttons(l));
  };
  const remind = (l) => send(`<b>Напоминание</b>\n\n${esc(l.name || "Без имени")}, ${esc(l.contact)}${l.need ? `\nНужно: ${esc(NEED[l.need] || l.need)}` : ""}`, buttons(l));
  return { ready, stat, lead, remind };
}
