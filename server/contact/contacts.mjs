// Turns what a visitor typed into something the CRM can open: a WhatsApp number, a Telegram name, an address.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const WAYS = ["whatsapp", "telegram", "phone", "email"];

// Local numbers get the country code of the page language: 8 701 -> 7701 (ru, kk), 0905 -> 421905 (sk) and so on.
const CODE = { ru: "7", kk: "7", sk: "421", cs: "420", de: "49", fr: "33" };
export function phoneOf(raw, lang) {
  const s = String(raw).trim();
  let d = s.replace(/\D/g, "");
  if (d.length < 8 || d.length > 15 || /[a-zа-я@]/i.test(s)) return "";
  if (s.startsWith("+")) return d;
  if (d.startsWith("00")) return d.slice(2);
  const code = CODE[lang];
  if (code === "7") {
    if (d.length === 11 && d[0] === "8") return "7" + d.slice(1);
    if (d.length === 10) return "7" + d;
    return d;
  }
  if (code && d[0] === "0") return code + d.slice(1);
  if (code === "420" && d.length === 9) return code + d;
  return d;
}
export function telegramOf(raw) {
  const m = /^(?:https?:\/\/)?(?:t\.me\/|telegram\.me\/)?@?([a-z][a-z0-9_]{3,31})\/?$/i.exec(String(raw).trim());
  return m ? m[1] : "";
}
export const emailOf = (raw) => (EMAIL.test(String(raw).trim()) ? String(raw).trim().toLowerCase() : "");

// Returns { phone, tg, email } for a contact, or null when it cannot be used.
export function readContact(way, raw, lang) {
  const phone = phoneOf(raw, lang), tg = telegramOf(raw), email = emailOf(raw);
  if (way === "email") return email ? { email } : null;
  if (way === "telegram") return tg ? { tg } : phone ? { phone } : null;
  return phone ? { phone } : null;
}
// Free text, as in the bot ("my number is ..., @name"): takes whatever it finds.
export function findContacts(text, lang) {
  const out = {};
  for (const part of String(text).split(/[\s,;]+/)) {
    if (!out.email && emailOf(part)) out.email = emailOf(part);
    else if (!out.tg && /^@|t\.me\//i.test(part) && telegramOf(part)) out.tg = telegramOf(part);
  }
  const m = /\+?\d[\d\s().-]{6,}\d/.exec(String(text));
  if (m && phoneOf(m[0], lang)) out.phone = phoneOf(m[0], lang);
  return out;
}
