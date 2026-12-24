import type { Lang } from "./i18n";

// Real clients the owner allowed us to name, by project id from lib/data.ts. Only what the owner said: no quotes, no phone.
// `text` follows the name after a comma on the project page and stands on its own line on the home page.
type Client = { name: string; text: string };
export const clientsUi: Record<Lang, { label: string; title: string }> = {
  ru: { label: "Клиент", title: "С кем мы уже работали" },
  kk: { label: "Клиент", title: "Кіммен жұмыс істедік" },
  en: { label: "Client", title: "Who we have worked with" },
  de: { label: "Kunde", title: "Mit wem wir gearbeitet haben" },
  fr: { label: "Client", title: "Ils ont travaillé avec nous" },
  sk: { label: "Klient", title: "S kým sme už pracovali" },
  cs: { label: "Klient", title: "S kým jsme už pracovali" },
};
export const clients: Record<string, Record<Lang, Client>> = {
  storage: {
    ru: { name: "People Group", text: "сеть из 17 ресторанов. Сделали для неё несколько проектов, среди них склад и проверка цен." },
    kk: { name: "People Group", text: "17 мейрамханадан тұратын желі. Ол үшін бірнеше жоба жасадық, олардың ішінде қойма мен бағаны тексеру бар." },
    en: { name: "People Group", text: "a chain of 17 restaurants. We built several projects for them, including stock control and price checks." },
    de: { name: "People Group", text: "eine Kette mit 17 Restaurants. Für sie haben wir mehrere Projekte umgesetzt, darunter Lagerverwaltung und Preisprüfung." },
    fr: { name: "People Group", text: "une chaîne de 17 restaurants. Nous avons réalisé pour elle plusieurs projets, dont la gestion du stock et le contrôle des prix." },
    sk: { name: "People Group", text: "sieť 17 reštaurácií. Urobili sme pre ňu viacero projektov, medzi nimi sklad a kontrolu cien." },
    cs: { name: "People Group", text: "síť 17 restaurací. Udělali jsme pro ni několik projektů, mezi nimi sklad a kontrolu cen." },
  },
  dizeltrade: {
    ru: { name: "Василий Сперанский", text: "Россия. Возит топливо в труднодоступные места." },
    kk: { name: "Василий Сперанский", text: "Ресей. Жетуі қиын жерлерге жанармай тасиды." },
    en: { name: "Vasily Speransky", text: "Russia. Delivers fuel to hard-to-reach places." },
    de: { name: "Wassili Speranski", text: "Russland. Liefert Kraftstoff an schwer erreichbare Orte." },
    fr: { name: "Vassili Speranski", text: "Russie. Livre du carburant dans des lieux difficiles d'accès." },
    sk: { name: "Vasilij Speranskij", text: "Rusko. Vozí palivo na ťažko dostupné miesta." },
    cs: { name: "Vasilij Speranskij", text: "Rusko. Vozí palivo na těžko dostupná místa." },
  },
  tradinglearn: {
    ru: { name: "FinTechFinance", text: "команда, для которой мы сделали программу по торговле на бирже с позициями лонг и шорт." },
    kk: { name: "FinTechFinance", text: "команда. Олар үшін биржада лонг және шорт позицияларымен сауда жасайтын бағдарлама әзірледік." },
    en: { name: "FinTechFinance", text: "a team we built exchange trading software for, with long and short positions." },
    de: { name: "FinTechFinance", text: "ein Team, für das wir ein Programm zum Börsenhandel mit Long- und Short-Positionen entwickelt haben." },
    fr: { name: "FinTechFinance", text: "une équipe pour laquelle nous avons créé un logiciel de trading boursier avec positions longues et courtes." },
    sk: { name: "FinTechFinance", text: "tím, pre ktorý sme vytvorili program na obchodovanie na burze s pozíciami long a short." },
    cs: { name: "FinTechFinance", text: "tým, pro který jsme vytvořili program pro obchodování na burze s pozicemi long a short." },
  },
};
// Which client an industry page shows at the top.
export const nicheClient: Record<string, string> = { restaurant: "storage", wholesale: "dizeltrade" };
export const clientLine = (id: string, lang: Lang) => (clients[id] ? `${clients[id][lang].name}, ${clients[id][lang].text}` : "");
