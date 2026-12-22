import { siteConfig, projects } from "./data";
import type { Lang } from "./i18n";

// The new two-sided demos speak Russian, Kazakh and English; every other site language opens the English one.
const TRILINGUAL = ["restaurant", "garage", "botfactory"];
export const demoLang = (lang: Lang) => (lang === "ru" || lang === "kk" ? lang : "en");
export const demoUrl = (id: string, lang: Lang) => {
  const p = projects.find((x) => x.id === id)!;
  return `https://${p.subdomain}.${siteConfig.domain}/${TRILINGUAL.includes(id) ? `?lang=${demoLang(lang)}` : ""}`;
};
// Those demos also have a picture per language: public/shots/<id>.webp is English.
export const shotOf = (id: string, lang: Lang) => `/shots/${id}${TRILINGUAL.includes(id) && demoLang(lang) !== "en" ? `-${demoLang(lang)}` : ""}.webp`;
