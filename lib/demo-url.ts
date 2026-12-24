import { siteConfig, projects } from "./data";
import type { Lang } from "./i18n";

// The new two-sided demos speak Russian, Kazakh and English; every other site language opens the English one.
const TRILINGUAL = ["restaurant", "garage", "botfactory"];
export const demoLang = (lang: Lang, id = "restaurant") => (TRILINGUAL.includes(id) && (lang === "ru" || lang === "kk") ? lang : "en");
// Demos in English only still get the language: the line on top of them and the contact form speak it.
export const demoUrl = (id: string, lang: Lang, kind?: string) => {
  const p = projects.find((x) => x.id === id)!;
  return `https://${p.subdomain}.${siteConfig.domain}/?lang=${lang}${kind ? `&kind=${kind}` : ""}`;
};
// What a visitor of this case or demo most likely needs: preselected in the contact form (ids from lib/pricing.json).
export const needOf: Record<string, string> = {
  restaurant: "booking", garage: "booking", clinic: "booking", spaces: "booking", rentoworld: "booking", botfactory: "bot",
  dizeltrade: "system", storage: "system", caspianflow: "system", hr: "system", shipter: "system", tradinglearn: "system",
};
// Those demos also have a picture per language: public/shots/<id>.webp is English.
export const shotOf = (id: string, lang: Lang) => `/shots/${id}${demoLang(lang, id) !== "en" ? `-${demoLang(lang, id)}` : ""}.webp`;
