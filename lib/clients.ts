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
    ru: { name: "People Group", text: "сеть из 17 ресторанов. Один из наших проектов для неё: система склада для проверки остатков, сверки поставщиков и закупок." },
    kk: { name: "People Group", text: "17 мейрамханадан тұратын желі. Ол үшін жасаған жобаларымыздың бірі қойма жүйесі: қалдықты, жеткізушілерді және сатып алуды тексеру." },
    en: { name: "People Group", text: "a chain of 17 restaurants. One of our projects for them is a stock system that checks stock levels and reconciles suppliers and purchases." },
    de: { name: "People Group", text: "eine Kette mit 17 Restaurants. Eines unserer Projekte für sie ist ein Lagersystem, das Bestände prüft und Lieferanten und Einkäufe abgleicht." },
    fr: { name: "People Group", text: "une chaîne de 17 restaurants. L'un de nos projets pour elle est un système de stock qui vérifie les quantités, les fournisseurs et les achats." },
    sk: { name: "People Group", text: "sieť 17 reštaurácií. Jeden z našich projektov pre ňu je skladový systém na kontrolu zásob, dodávateľov a nákupov." },
    cs: { name: "People Group", text: "síť 17 restaurací. Jeden z našich projektů pro ni je skladový systém pro kontrolu zásob, dodavatelů a nákupů." },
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
    ru: { name: "FinTechFinance", text: "команда, для которой мы создали программу по обучению торговле на бирже с ценами в реальном времени." },
    kk: { name: "FinTechFinance", text: "команда. Олар үшін биржада сауда жасауды нақты уақыттағы бағалармен үйрететін бағдарлама әзірледік." },
    en: { name: "FinTechFinance", text: "a team we built software for that teaches exchange trading with real-time prices." },
    de: { name: "FinTechFinance", text: "ein Team, für das wir ein Lernprogramm für den Börsenhandel mit Kursen in Echtzeit entwickelt haben." },
    fr: { name: "FinTechFinance", text: "une équipe pour laquelle nous avons créé un logiciel d'apprentissage du trading boursier avec des prix en temps réel." },
    sk: { name: "FinTechFinance", text: "tím, pre ktorý sme vytvorili program na výučbu obchodovania na burze s cenami v reálnom čase." },
    cs: { name: "FinTechFinance", text: "tým, pro který jsme vytvořili program pro výuku obchodování na burze s cenami v reálném čase." },
  },
};
// Which client an industry page shows at the top.
export const nicheClient: Record<string, string> = { restaurant: "storage", wholesale: "dizeltrade" };
export const clientLine = (id: string, lang: Lang) => (clients[id] ? `${clients[id][lang].name}, ${clients[id][lang].text}` : "");
