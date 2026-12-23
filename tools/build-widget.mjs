// Puts widget/lead.js together with its texts, styles, icons, prices and contacts into public/lead.js.
// Runs before every site build (npm "prebuild"). Sources of truth: widget/, lib/pricing.json, lib/contact.json, lib/*-text.ts.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const json = (p) => JSON.parse(read(p));
const fromTs = (p) => import("data:text/javascript;base64," + Buffer.from(ts.transpileModule(read(p), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText).toString("base64"));

const [{ homeText }, { pricingText }] = await Promise.all([fromTs("lib/home-text.ts"), fromTs("lib/pricing-text.ts")]);
const text = json("widget/text.json");
const keys = JSON.stringify(Object.keys(text.en).sort());
for (const [l, t] of Object.entries(text)) {
  if (JSON.stringify(Object.keys(t).sort()) !== keys) throw new Error(`widget/text.json: "${l}" has other keys than "en"`);
  t.cta = homeText[l].cta; // one label for one action, on every page and in every demo
}
const price = Object.fromEntries(json("lib/pricing.json").items.map((i) => [i.id, { KZT: i.prices.KZT, EUR: i.prices.EUR, time: Object.fromEntries(Object.keys(text).map((l) => [l, pricingText[l].times[i.time]])) }]));
const { whatsapp, telegramBot, email } = json("lib/contact.json");
if (whatsapp && !/^\d{10,15}$/.test(whatsapp)) throw new Error("lib/contact.json: whatsapp must be digits only, with the country code");
const css = read("widget/lead.css").replace(/\n+/g, "").trim();

const put = { text, price, contact: { whatsapp, telegramBot, email }, icons: json("widget/icons.json"), css };
let out = read("widget/lead.js");
for (const [k, v] of Object.entries(put)) {
  const mark = new RegExp(`/\\*@${k}\\*/(\\{\\}|"")`);
  if (!mark.test(out)) throw new Error(`widget/lead.js: no place for ${k}`);
  out = out.replace(mark, () => JSON.stringify(v));
}
writeFileSync(join(root, "public/lead.js"), out);
console.log("built public/lead.js", Math.round(out.length / 1024) + " KB");
