import type { Lang } from "./i18n";

// "What we can build": ideas that are NOT built yet are labelled as concepts. Only the projects in lib/data.ts are real work.
export type IdeaId = "iiko" | "shop" | "assistant" | "courier" | "crm" | "loyalty";
export const ideaIds: IdeaId[] = ["iiko", "shop", "assistant", "courier", "crm", "loyalty"];

type Idea = { title: string; text: string };
type Ui = { title: string; sub: string; concept: string; ask: string; live: string; more: string; all: string; items: Record<IdeaId, Idea> };

export const ideas: Record<Lang, Ui> = {
  en: {
    title: "Examples of what we can build",
    sub: "Open a live project above, or pick an idea below. Concepts are not built yet: tell us what you need and we build it around your business.",
    concept: "Concept", ask: "Discuss this", live: "Live demo", more: "More projects", all: "All projects",
    items: {
      iiko: { title: "Telegram bot for iiko", text: "Guests see the menu, order and track delivery in Telegram. Orders go straight into your iiko system." },
      shop: { title: "Telegram shop", text: "Catalogue, cart and payment inside Telegram. You manage products and orders in one simple panel." },
      assistant: { title: "AI assistant for clients", text: "Answers customer questions from your own prices and documents, day and night, and hands over to a person when needed." },
      courier: { title: "Courier and delivery tracking", text: "Routes, statuses and proof of delivery in a mini app for drivers, with live status for the office." },
      crm: { title: "CRM instead of Excel", text: "Customers, deals and tasks in one place, shaped around how your team already works." },
      loyalty: { title: "Loyalty in Telegram", text: "Points, cashback and personal offers for returning customers without a separate app." },
    },
  },
  ru: {
    title: "Примеры того, что мы можем построить",
    sub: "Откройте живой проект выше или выберите идею ниже. Концепты ещё не построены: расскажите, что нужно, и мы сделаем под ваш бизнес.",
    concept: "Концепт", ask: "Обсудить", live: "Живое демо", more: "Другие проекты", all: "Все проекты",
    items: {
      iiko: { title: "Telegram-бот для iiko", text: "Гости смотрят меню, заказывают и следят за доставкой в Telegram. Заказы сразу попадают в вашу iiko." },
      shop: { title: "Магазин в Telegram", text: "Каталог, корзина и оплата внутри Telegram. Товары и заказы вы ведёте в одной простой панели." },
      assistant: { title: "ИИ-ассистент для клиентов", text: "Отвечает на вопросы клиентов по вашим ценам и документам круглосуточно и зовёт человека, когда нужно." },
      courier: { title: "Курьеры и отслеживание доставки", text: "Маршруты, статусы и подтверждение доставки в мини-приложении для водителей, а офис видит всё онлайн." },
      crm: { title: "CRM вместо Excel", text: "Клиенты, сделки и задачи в одном месте, под то, как ваша команда уже работает." },
      loyalty: { title: "Лояльность в Telegram", text: "Баллы, кэшбэк и персональные предложения для постоянных клиентов без отдельного приложения." },
    },
  },
  kk: {
    title: "Біз жасай алатын мысалдар",
    sub: "Жоғарыдағы жұмыс істейтін жобаны ашыңыз немесе төмендегі идеяны таңдаңыз. Концепттер әлі жасалмаған: не керегін айтыңыз, бизнесіңізге бейімдеп жасаймыз.",
    concept: "Концепт", ask: "Талқылау", live: "Тірі демо", more: "Басқа жобалар", all: "Барлық жобалар",
    items: {
      iiko: { title: "iiko үшін Telegram-бот", text: "Қонақтар мәзірді көріп, тапсырыс беріп, жеткізуді Telegram-да бақылайды. Тапсырыстар тікелей iiko жүйеңізге түседі." },
      shop: { title: "Telegram-дағы дүкен", text: "Каталог, себет және төлем Telegram ішінде. Тауарлар мен тапсырыстарды бір қарапайым панельден басқарасыз." },
      assistant: { title: "Клиенттерге арналған ЖИ-көмекші", text: "Клиент сұрақтарына сіздің бағаларыңыз бен құжаттарыңыз бойынша күні-түні жауап береді, қажет болса адамға жібереді." },
      courier: { title: "Курьерлер және жеткізуді бақылау", text: "Жүргізушілерге арналған мини-қосымшада маршруттар, мәртебелер және жеткізу растауы, кеңсе бәрін онлайн көреді." },
      crm: { title: "Excel орнына CRM", text: "Клиенттер, мәмілелер және тапсырмалар бір жерде, командаңыздың жұмыс тәсіліне сай." },
      loyalty: { title: "Telegram-дағы адалдық бағдарламасы", text: "Тұрақты клиенттерге ұпайлар, кэшбэк және жеке ұсыныстар, бөлек қосымшасыз." },
    },
  },
  de: {
    title: "Beispiele, was wir bauen können",
    sub: "Öffnen Sie oben ein laufendes Projekt oder wählen Sie unten eine Idee. Konzepte sind noch nicht gebaut: Sagen Sie uns, was Sie brauchen, und wir bauen es passend zu Ihrem Betrieb.",
    concept: "Konzept", ask: "Besprechen", live: "Live-Demo", more: "Weitere Projekte", all: "Alle Projekte",
    items: {
      iiko: { title: "Telegram-Bot für iiko", text: "Gäste sehen die Karte, bestellen und verfolgen die Lieferung in Telegram. Bestellungen landen direkt in Ihrem iiko-System." },
      shop: { title: "Telegram-Shop", text: "Katalog, Warenkorb und Zahlung in Telegram. Produkte und Bestellungen verwalten Sie in einem einfachen Panel." },
      assistant: { title: "KI-Assistent für Kunden", text: "Beantwortet Kundenfragen rund um die Uhr anhand Ihrer Preise und Dokumente und übergibt bei Bedarf an einen Menschen." },
      courier: { title: "Kuriere und Lieferverfolgung", text: "Routen, Status und Zustellnachweis in einer Mini-App für Fahrer, mit Live-Übersicht fürs Büro." },
      crm: { title: "CRM statt Excel", text: "Kunden, Deals und Aufgaben an einem Ort, passend zu dem, wie Ihr Team schon arbeitet." },
      loyalty: { title: "Treueprogramm in Telegram", text: "Punkte, Cashback und persönliche Angebote für Stammkunden ohne eigene App." },
    },
  },
  fr: {
    title: "Exemples de ce que nous pouvons construire",
    sub: "Ouvrez un projet en ligne ci-dessus ou choisissez une idée ci-dessous. Les concepts ne sont pas encore réalisés : dites-nous ce qu'il vous faut, nous le construisons autour de votre activité.",
    concept: "Concept", ask: "En discuter", live: "Démo en ligne", more: "Autres projets", all: "Tous les projets",
    items: {
      iiko: { title: "Bot Telegram pour iiko", text: "Les clients consultent le menu, commandent et suivent la livraison dans Telegram. Les commandes arrivent directement dans votre iiko." },
      shop: { title: "Boutique Telegram", text: "Catalogue, panier et paiement dans Telegram. Vous gérez produits et commandes dans un panneau simple." },
      assistant: { title: "Assistant IA pour vos clients", text: "Répond aux questions des clients à partir de vos tarifs et documents, jour et nuit, et passe la main à une personne si besoin." },
      courier: { title: "Coursiers et suivi des livraisons", text: "Itinéraires, statuts et preuve de livraison dans une mini-app pour les livreurs, avec suivi en direct pour le bureau." },
      crm: { title: "Un CRM à la place d'Excel", text: "Clients, affaires et tâches au même endroit, adaptés à la façon dont votre équipe travaille déjà." },
      loyalty: { title: "Fidélité dans Telegram", text: "Points, cashback et offres personnalisées pour les clients fidèles, sans application séparée." },
    },
  },
  sk: {
    title: "Príklady toho, čo vieme postaviť",
    sub: "Otvorte hore živý projekt alebo vyberte nápad nižšie. Koncepty ešte nie sú postavené: povedzte, čo potrebujete, a urobíme to na mieru vášmu podnikaniu.",
    concept: "Koncept", ask: "Prebrať", live: "Živé demo", more: "Ďalšie projekty", all: "Všetky projekty",
    items: {
      iiko: { title: "Telegram bot pre iiko", text: "Hostia vidia menu, objednávajú a sledujú doručenie v Telegrame. Objednávky idú priamo do vášho iiko." },
      shop: { title: "Obchod v Telegrame", text: "Katalóg, košík a platba v Telegrame. Produkty a objednávky spravujete v jednom jednoduchom paneli." },
      assistant: { title: "AI asistent pre zákazníkov", text: "Odpovedá na otázky zákazníkov podľa vašich cien a dokumentov nonstop a v prípade potreby odovzdá človeku." },
      courier: { title: "Kuriéri a sledovanie doručenia", text: "Trasy, stavy a potvrdenie doručenia v mini aplikácii pre vodičov, kancelária vidí všetko naživo." },
      crm: { title: "CRM namiesto Excelu", text: "Zákazníci, obchody a úlohy na jednom mieste, podľa toho, ako váš tím už pracuje." },
      loyalty: { title: "Vernosť v Telegrame", text: "Body, cashback a osobné ponuky pre stálych zákazníkov bez samostatnej aplikácie." },
    },
  },
  cs: {
    title: "Příklady toho, co umíme postavit",
    sub: "Otevřete nahoře živý projekt nebo vyberte nápad níže. Koncepty ještě nejsou postavené: řekněte, co potřebujete, a uděláme to na míru vašemu podnikání.",
    concept: "Koncept", ask: "Probrat", live: "Živé demo", more: "Další projekty", all: "Všechny projekty",
    items: {
      iiko: { title: "Telegram bot pro iiko", text: "Hosté vidí menu, objednávají a sledují doručení v Telegramu. Objednávky jdou rovnou do vašeho iiko." },
      shop: { title: "Obchod v Telegramu", text: "Katalog, košík a platba v Telegramu. Produkty a objednávky spravujete v jednom jednoduchém panelu." },
      assistant: { title: "AI asistent pro zákazníky", text: "Odpovídá na dotazy zákazníků podle vašich cen a dokumentů nonstop a v případě potřeby předá člověku." },
      courier: { title: "Kurýři a sledování doručení", text: "Trasy, stavy a potvrzení doručení v mini aplikaci pro řidiče, kancelář vidí vše živě." },
      crm: { title: "CRM místo Excelu", text: "Zákazníci, obchody a úkoly na jednom místě, podle toho, jak váš tým už pracuje." },
      loyalty: { title: "Věrnost v Telegramu", text: "Body, cashback a osobní nabídky pro stálé zákazníky bez samostatné aplikace." },
    },
  },
};
