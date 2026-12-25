import type { Lang } from "./i18n";

// Copy for the pricing section, the savings calculator, the "who is behind the studio" block and the cases header.
// The German, French, Slovak, Czech and Kazakh strings should get a quick read by a native speaker before launch.
export type PricingText = {
  nav: string;
  title: string;
  sub: string;
  regionLabel: string;
  regions: { cis: string; intl: string };
  regionNote: { cis: string; intl: string };
  currencyLabel: string;
  from: string;
  to: string;
  perMonth: string;
  timeLabel: string;
  times: Record<string, string>;
  items: Record<string, { title: string; text: string }>;
  startLabel: string;
  note: string;
  studio: { title: string; text: string; point1: string; point2: string; point3: string; contract: string; owner: string };
  cases: { title: string; demoTag: string; sub: string; highlight: string; sector: string; changed: string };
};

export const pricingText: Record<Lang, PricingText> = {
  en: {
    nav: "Pricing",
    title: "What it costs",
    sub: "Guide prices. You get a written offer with a fixed scope and a fixed price before any work starts.",
    regionLabel: "Region", regions: { cis: "Kazakhstan and CIS", intl: "International" },
    regionNote: { cis: "Prices for clients in Kazakhstan and the CIS. The contract is with our sole proprietorship in Kazakhstan.", intl: "Prices for international clients. The contract is with our company in the EU, MoraAgency OÜ, Estonia." },
    currencyLabel: "Currency", from: "from", to: "to", perMonth: "per month", timeLabel: "Time",
    times: { "1-3w": "1-3 weeks", "3-8w": "3-8 weeks", "2-4m": "2-4 months", "1-2w": "1-2 weeks", month: "ongoing" },
    items: {
      site: { title: "A website that brings enquiries", text: "Design, copy structure, forms and quote requests, fast on every phone, ready to be found." },
      bot: { title: "A Telegram bot or automation", text: "A shop, courses or a private club in Telegram, reminders and reports that run without you." },
      booking: { title: "Online booking and orders", text: "For a restaurant, salon, clinic or garage: orders or a calendar, reminders, payments, a staff view." },
      system: { title: "A business system", text: "For wholesale, warehouses, deliveries and chains: stock, orders, staff and invoices instead of Excel and paper." },
      integration: { title: "An integration", text: "We link the software you already have: accounting, a till, an online shop or a CRM, so data is entered once." },
      support: { title: "Hosting and support", text: "Fast, reliable servers, kept online around the clock, with updates and repairs within 24 hours. Without support, the system stops or moves to your own server for a separate fee." },
      start: { title: "Analysis and prototype", text: "Analysis and a clickable prototype in 1-2 weeks. The amount is credited towards the project if we continue." },
    },
    startLabel: "Start small", note: "You do not need to add these up: it is usually one line from the list plus support. The exact price depends on the scope, and you get it in writing.",
    studio: {
      title: "Who is behind the studio",
      text: "Mirelli Studio is run by its founder, who is also the developer. You talk directly to the person who builds your system.",
      point1: "A direct line to the developer", point2: "Fast decisions, no layers of managers", point3: "One person responsible for the result",
      contract: "Contract and payment", owner: "Founder and developer with many years of experience at large IT companies",
    },
    cases: { title: "Cases", demoTag: "Demo site on sample data. The name is the one the project had when it was built.", sub: "Working systems built for real clients, shown here on sample data. Open any of them and try it.", highlight: "One restaurant group freed about 100 hours of manual work.", sector: "Sector", changed: "What changed" },
  },
  ru: {
    nav: "Цены",
    title: "Сколько это стоит",
    sub: "Ориентиры. До начала работы вы получаете письменную смету, где закреплены состав работ и цена.",
    regionLabel: "Регион", regions: { cis: "Казахстан и СНГ", intl: "Международные клиенты" },
    regionNote: { cis: "Цены для клиентов в Казахстане и СНГ. Договор заключается с нашим ИП в Казахстане.", intl: "Цены для международных клиентов. Договор заключается с нашей компанией в ЕС: MoraAgency OÜ, Эстония." },
    currencyLabel: "Валюта", from: "от", to: "до", perMonth: "в месяц", timeLabel: "Срок",
    times: { "1-3w": "1-3 недели", "3-8w": "3-8 недель", "2-4m": "2-4 месяца", "1-2w": "1-2 недели", month: "постоянно" },
    items: {
      site: { title: "Сайт, который приносит заявки", text: "Дизайн, структура текстов, формы и запросы на расчёт, быстро на любом телефоне, готов к поиску." },
      bot: { title: "Telegram-бот или автоматизация", text: "Магазин, курсы или закрытый клуб в Telegram, напоминания и отчёты, которые работают без вас." },
      booking: { title: "Онлайн-запись и заказы", text: "Для ресторана, салона, клиники или автосервиса: заказы или календарь, напоминания, оплата, экран для сотрудников." },
      system: { title: "Система для бизнеса", text: "Для опта, склада, доставки и сетей: остатки, заказы, сотрудники и счета вместо Excel и бумаги." },
      integration: { title: "Интеграция", text: "Связываем программы, которые у вас уже есть: бухгалтерию, кассу, интернет-магазин или базу клиентов, чтобы данные вводились один раз." },
      support: { title: "Хостинг и поддержка", text: "Быстрые и надёжные серверы, онлайн круглосуточно, с обновлениями. Поломки чиним в течение 24 часов. Без поддержки система останавливается или переезжает на ваш сервер за отдельную плату." },
      start: { title: "Разбор и прототип", text: "Разбор задачи и кликабельный прототип за 1-2 недели. Сумма засчитывается в проект, если продолжаем." },
    },
    startLabel: "Начните с малого", note: "Складывать всё не нужно: обычно это одна строка из списка и поддержка. Точная цена зависит от состава работ, вы получаете её письменно.",
    studio: {
      title: "Кто стоит за студией",
      text: "Mirelli Studio ведёт основатель, который сам же и разработчик. Вы общаетесь напрямую с тем, кто строит вашу систему.",
      point1: "Прямой контакт с разработчиком", point2: "Быстрые решения, без цепочки менеджеров", point3: "Один человек отвечает за результат",
      contract: "Договор и оплата", owner: "Основатель и разработчик с многолетним опытом работы в крупных IT-компаниях",
    },
    cases: { title: "Кейсы", demoTag: "Демо-сайт на тестовых данных. Название то, под которым проект создавался.", sub: "Рабочие системы, построенные для реальных клиентов, здесь на тестовых данных. Откройте любую и попробуйте.", highlight: "Одна ресторанная сеть освободила около 100 часов ручной работы.", sector: "Сфера", changed: "Что изменилось" },
  },
  de: {
    nav: "Preise",
    title: "Was es kostet",
    sub: "Richtwerte. Vor Arbeitsbeginn erhalten Sie ein schriftliches Angebot mit festem Umfang und festem Preis.",
    regionLabel: "Region", regions: { cis: "Kasachstan und GUS", intl: "International" },
    regionNote: { cis: "Preise für Kunden in Kasachstan und der GUS. Der Vertrag besteht mit unserem Einzelunternehmen in Kasachstan.", intl: "Preise für internationale Kunden. Ihr Vertragspartner ist unser Unternehmen in der EU: MoraAgency OÜ, Estland." },
    currencyLabel: "Währung", from: "ab", to: "bis", perMonth: "pro Monat", timeLabel: "Dauer",
    times: { "1-3w": "1-3 Wochen", "3-8w": "3-8 Wochen", "2-4m": "2-4 Monate", "1-2w": "1-2 Wochen", month: "laufend" },
    items: {
      site: { title: "Eine Website, die Anfragen bringt", text: "Design, Textstruktur, Formulare und Angebotsanfragen, schnell auf jedem Handy, bereit für die Suche." },
      bot: { title: "Ein Telegram-Bot oder Automatisierung", text: "Ein Shop, Kurse oder ein geschlossener Club in Telegram, Erinnerungen und Berichte, die ohne Sie laufen." },
      booking: { title: "Online-Buchung und Bestellungen", text: "Für Restaurant, Salon, Praxis oder Werkstatt: Bestellungen oder Kalender, Erinnerungen, Zahlung, Ansicht fürs Team." },
      system: { title: "Ein Geschäftssystem", text: "Für Großhandel, Lager, Lieferung und Filialbetriebe: Bestand, Aufträge, Personal und Rechnungen statt Excel und Papier." },
      integration: { title: "Eine Anbindung", text: "Wir verbinden Programme, die Sie schon haben: Buchhaltung, Kasse, Onlineshop oder Kundenkartei, damit Daten nur einmal erfasst werden." },
      support: { title: "Hosting und Support", text: "Schnelle, zuverlässige Server, rund um die Uhr online, mit Updates und Fehlerbehebung innerhalb von 24 Stunden. Ohne Support wird das System abgeschaltet oder gegen gesonderte Bezahlung auf Ihren Server umgezogen." },
      start: { title: "Analyse und Prototyp", text: "Analyse und klickbarer Prototyp in 1-2 Wochen. Der Betrag wird auf das Projekt angerechnet, wenn wir weitermachen." },
    },
    startLabel: "Klein anfangen", note: "Sie müssen nicht alles addieren: Meist ist es eine Zeile aus der Liste plus Support. Der genaue Preis hängt vom Umfang ab, Sie erhalten ihn schriftlich als Festpreis.",
    studio: {
      title: "Wer hinter dem Studio steht",
      text: "Mirelli Studio wird vom Gründer geführt, der selbst entwickelt. Sie sprechen direkt mit der Person, die Ihr System baut.",
      point1: "Direkter Draht zum Entwickler", point2: "Schnelle Entscheidungen, keine Manager-Ebenen", point3: "Eine Person verantwortet das Ergebnis",
      contract: "Vertrag und Zahlung", owner: "Gründer und Entwickler mit langjähriger Erfahrung in großen IT-Unternehmen",
    },
    cases: { title: "Fälle", demoTag: "Demo-Seite mit Beispieldaten. Der Name ist der, den das Projekt beim Bau hatte.", sub: "Funktionierende Systeme für echte Kunden, hier mit Beispieldaten. Öffnen Sie eines und probieren Sie es aus.", highlight: "Eine Restaurantgruppe hat rund 100 Stunden Handarbeit eingespart.", sector: "Branche", changed: "Was sich geändert hat" },
  },
  fr: {
    nav: "Tarifs",
    title: "Combien ça coûte",
    sub: "Prix indicatifs. Avant le début, vous recevez un devis écrit avec un périmètre et un prix fixes.",
    regionLabel: "Région", regions: { cis: "Kazakhstan et CEI", intl: "International" },
    regionNote: { cis: "Tarifs pour les clients au Kazakhstan et dans la CEI. Le contrat est conclu avec notre entreprise individuelle au Kazakhstan.", intl: "Tarifs pour les clients internationaux. Le contrat est conclu avec notre société dans l'UE : MoraAgency OÜ, Estonie." },
    currencyLabel: "Devise", from: "à partir de", to: "jusqu'à", perMonth: "par mois", timeLabel: "Délai",
    times: { "1-3w": "1-3 semaines", "3-8w": "3-8 semaines", "2-4m": "2-4 mois", "1-2w": "1-2 semaines", month: "en continu" },
    items: {
      site: { title: "Un site qui apporte des demandes", text: "Design, structure des textes, formulaires et demandes de devis, rapide sur tous les mobiles, prêt pour la recherche." },
      bot: { title: "Un bot Telegram ou une automatisation", text: "Une boutique, des cours ou un club privé dans Telegram, des rappels et des rapports qui tournent sans vous." },
      booking: { title: "Réservation en ligne et commandes", text: "Pour restaurant, salon, clinique ou garage : commandes ou agenda, rappels, paiement, écran pour l'équipe." },
      system: { title: "Un système de gestion", text: "Pour grossistes, entrepôts, livraisons et réseaux : stock, commandes, personnel et factures au lieu d'Excel et du papier." },
      integration: { title: "Une intégration", text: "Nous relions les logiciels que vous avez déjà : comptabilité, caisse, boutique en ligne ou fichier clients, pour ne saisir les données qu'une fois." },
      support: { title: "Hébergement et support", text: "Des serveurs rapides et fiables, en ligne en permanence, avec mises à jour et réparations sous 24 heures. Sans support, le système s'arrête ou passe sur votre serveur, avec un transfert facturé à part." },
      start: { title: "Analyse et prototype", text: "Analyse et prototype cliquable en 1-2 semaines. Le montant est déduit du projet si nous continuons." },
    },
    startLabel: "Commencez petit", note: "Inutile de tout additionner : il s'agit en général d'une ligne de la liste et de l'assistance. Le prix exact dépend du périmètre, vous le recevez par écrit.",
    studio: {
      title: "Qui est derrière le studio",
      text: "Mirelli Studio est dirigé par son fondateur, qui est aussi le développeur. Vous parlez directement à la personne qui construit votre système.",
      point1: "Une ligne directe avec le développeur", point2: "Des décisions rapides, sans couches de managers", point3: "Une seule personne responsable du résultat",
      contract: "Contrat et paiement", owner: "Fondateur et développeur avec de nombreuses années d'expérience dans de grandes entreprises informatiques",
    },
    cases: { title: "Cas", demoTag: "Site de démonstration avec données d'exemple. Le nom est celui du projet lors de sa création.", sub: "Des systèmes qui fonctionnent, construits pour de vrais clients, ici sur des données d'exemple. Ouvrez-en un et essayez-le.", highlight: "Un groupe de restaurants a libéré environ 100 heures de travail manuel.", sector: "Secteur", changed: "Ce qui a changé" },
  },
  sk: {
    nav: "Ceny",
    title: "Koľko to stojí",
    sub: "Orientačné ceny. Pred začiatkom práce dostanete písomnú ponuku s pevným rozsahom a pevnou cenou.",
    regionLabel: "Región", regions: { cis: "Kazachstan a SNŠ", intl: "Medzinárodne" },
    regionNote: { cis: "Ceny pre klientov v Kazachstane a SNŠ. Zmluva sa uzatvára s naším živnostníkom v Kazachstane.", intl: "Ceny pre medzinárodných klientov. Zmluva sa uzatvára s našou spoločnosťou v EÚ: MoraAgency OÜ, Estónsko." },
    currencyLabel: "Mena", from: "od", to: "do", perMonth: "mesačne", timeLabel: "Čas",
    times: { "1-3w": "1-3 týždne", "3-8w": "3-8 týždňov", "2-4m": "2-4 mesiace", "1-2w": "1-2 týždne", month: "priebežne" },
    items: {
      site: { title: "Web, ktorý prináša dopyty", text: "Dizajn, štruktúra textov, formuláre a cenové dopyty, rýchly na každom mobile, pripravený na vyhľadávanie." },
      bot: { title: "Telegram bot alebo automatizácia", text: "Obchod, kurzy alebo uzavretý klub v Telegrame, pripomienky a prehľady, ktoré bežia bez vás." },
      booking: { title: "Online rezervácie a objednávky", text: "Pre reštauráciu, salón, ambulanciu alebo servis: objednávky alebo kalendár, pripomienky, platby, obrazovka pre tím." },
      system: { title: "Firemný systém", text: "Pre veľkoobchod, sklad, rozvoz a siete: zásoby, objednávky, ľudia a faktúry namiesto Excelu a papiera." },
      integration: { title: "Prepojenie", text: "Prepojíme programy, ktoré už máte: účtovníctvo, pokladňa, e-shop alebo databázu klientov, aby sa údaje zadávali raz." },
      support: { title: "Hosting a podpora", text: "Rýchle a spoľahlivé servery, online nepretržite, s aktualizáciami a opravami do 24 hodín. Bez podpory sa systém zastaví alebo sa za samostatný poplatok presunie na váš server." },
      start: { title: "Analýza a prototyp", text: "Analýza a klikateľný prototyp za 1-2 týždne. Suma sa započíta do projektu, ak pokračujeme." },
    },
    startLabel: "Začnite v malom", note: "Nemusíte to spočítavať: zvyčajne ide o jeden riadok zo zoznamu a podporu. Presná cena závisí od rozsahu a dostanete ju písomne.",
    studio: {
      title: "Kto stojí za štúdiom",
      text: "Mirelli Studio vedie zakladateľ, ktorý je zároveň vývojár. Rozprávate sa priamo s človekom, ktorý váš systém stavia.",
      point1: "Priama linka na vývojára", point2: "Rýchle rozhodnutia, žiadne vrstvy manažérov", point3: "Jeden človek zodpovedá za výsledok",
      contract: "Zmluva a platba", owner: "Zakladateľ a vývojár s dlhoročnými skúsenosťami vo veľkých IT firmách",
    },
    cases: { title: "Prípady", demoTag: "Demo stránka na vzorových dátach. Názov je ten, pod ktorým projekt vznikal.", sub: "Fungujúce systémy postavené pre skutočných klientov, tu na vzorových dátach. Otvorte ktorýkoľvek a vyskúšajte ho.", highlight: "Jedna reštauračná skupina uvoľnila približne 100 hodín ručnej práce.", sector: "Odvetvie", changed: "Čo sa zmenilo" },
  },
  cs: {
    nav: "Ceny",
    title: "Kolik to stojí",
    sub: "Orientační ceny. Před začátkem práce dostanete písemnou nabídku s pevným rozsahem a pevnou cenou.",
    regionLabel: "Region", regions: { cis: "Kazachstán a SNS", intl: "Mezinárodně" },
    regionNote: { cis: "Ceny pro klienty v Kazachstánu a SNS. Smlouva se uzavírá s naším živnostníkem v Kazachstánu.", intl: "Ceny pro mezinárodní klienty. Smlouva se uzavírá s naší společností v EU: MoraAgency OÜ, Estonsko." },
    currencyLabel: "Měna", from: "od", to: "do", perMonth: "měsíčně", timeLabel: "Doba",
    times: { "1-3w": "1-3 týdny", "3-8w": "3-8 týdnů", "2-4m": "2-4 měsíce", "1-2w": "1-2 týdny", month: "průběžně" },
    items: {
      site: { title: "Web, který přináší poptávky", text: "Design, struktura textů, formuláře a cenové poptávky, rychlý na každém mobilu, připravený na vyhledávání." },
      bot: { title: "Telegram bot nebo automatizace", text: "Obchod, kurzy nebo uzavřený klub v Telegramu, připomínky a přehledy, které běží bez vás." },
      booking: { title: "Online rezervace a objednávky", text: "Pro restauraci, salon, ordinaci nebo servis: objednávky nebo kalendář, připomínky, platby, obrazovka pro tým." },
      system: { title: "Firemní systém", text: "Pro velkoobchod, sklad, rozvoz a sítě: zásoby, objednávky, lidé a faktury místo Excelu a papíru." },
      integration: { title: "Propojení", text: "Propojíme programy, které už máte: účetnictví, pokladna, e-shop nebo databázi klientů, aby se údaje zadávaly jednou." },
      support: { title: "Hosting a podpora", text: "Rychlé a spolehlivé servery, online nepřetržitě, s aktualizacemi a opravami do 24 hodin. Bez podpory se systém zastaví nebo se za samostatný poplatek přesune na váš server." },
      start: { title: "Analýza a prototyp", text: "Analýza a proklikávací prototyp za 1-2 týdny. Částka se započítá do projektu, pokud pokračujeme." },
    },
    startLabel: "Začněte v malém", note: "Nemusíte to sčítat: obvykle jde o jeden řádek ze seznamu a podporu. Přesná cena závisí na rozsahu a dostanete ji písemně.",
    studio: {
      title: "Kdo stojí za studiem",
      text: "Mirelli Studio vede zakladatel, který je zároveň vývojář. Mluvíte přímo s člověkem, který váš systém staví.",
      point1: "Přímá linka na vývojáře", point2: "Rychlá rozhodnutí, žádné vrstvy manažerů", point3: "Jeden člověk odpovídá za výsledek",
      contract: "Smlouva a platba", owner: "Zakladatel a vývojář s dlouholetou praxí ve velkých IT firmách",
    },
    cases: { title: "Případy", demoTag: "Demo stránka na vzorových datech. Název je ten, pod kterým projekt vznikal.", sub: "Fungující systémy postavené pro skutečné klienty, zde na vzorových datech. Otevřete kterýkoli a vyzkoušejte ho.", highlight: "Jedna restaurační skupina uvolnila přibližně 100 hodin ruční práce.", sector: "Obor", changed: "Co se změnilo" },
  },
  kk: {
    nav: "Бағалар",
    title: "Қанша тұрады",
    sub: "Шамамен бағалар. Жұмыс басталғанға дейін жұмыс құрамы мен бағасы бекітілген жазбаша смета аласыз.",
    regionLabel: "Аймақ", regions: { cis: "Қазақстан және ТМД", intl: "Халықаралық" },
    regionNote: { cis: "Қазақстан мен ТМД клиенттеріне арналған бағалар. Шарт Қазақстандағы ЖК-мен жасалады.", intl: "Халықаралық клиенттерге арналған бағалар. Шарт ЕО-дағы компаниямызбен жасалады: MoraAgency OÜ, Эстония." },
    currencyLabel: "Валюта", from: "бастап", to: "дейін", perMonth: "айына", timeLabel: "Мерзімі",
    times: { "1-3w": "1-3 апта", "3-8w": "3-8 апта", "2-4m": "2-4 ай", "1-2w": "1-2 апта", month: "үздіксіз" },
    items: {
      site: { title: "Өтінім әкелетін сайт", text: "Дизайн, мәтін құрылымы, байланыс формалары мен баға сұрау, кез келген телефонда жылдам жұмыс істейді, іздеу жүйелеріне дайын." },
      bot: { title: "Telegram-бот немесе автоматтандыру", text: "Telegram ішіндегі дүкен, курстар немесе жабық клуб, сізсіз жұмыс істейтін еске салу мен есептер." },
      booking: { title: "Онлайн жазылу және тапсырыстар", text: "Мейрамхана, салон, клиника немесе автосервиске: тапсырыс не күнтізбе, еске салу, төлем, қызметкерлер экраны." },
      system: { title: "Бизнес жүйесі", text: "Көтерме сауда, қойма, жеткізу және желілерге: қалдық, тапсырыс, қызметкерлер мен шоттар Excel мен қағаздың орнына." },
      integration: { title: "Интеграция", text: "Сізде бар бағдарламаларды байланыстырамыз: бухгалтерия, касса, интернет-дүкен немесе клиенттер базасы, сонда дерек бір рет енгізіледі." },
      support: { title: "Хостинг және қолдау", text: "Жылдам әрі сенімді серверлер, тәулік бойы онлайн, жаңартулар бар, ақауды 24 сағат ішінде түзетеміз. Қолдаусыз жүйе тоқтайды немесе бөлек ақыға сіздің серверіңізге көшеді." },
      start: { title: "Талдау және прототип", text: "Тапсырманы талдау және басып көретін прототип 1-2 аптада. Жалғастырсақ, сомасы жоба құнына есептеледі." },
    },
    startLabel: "Кішіден бастаңыз", note: "Бәрін қосудың қажеті жоқ: әдетте тізімнен бір жол және қолдау жеткілікті. Нақты баға жұмыс құрамына байланысты, оны жазбаша аласыз.",
    studio: {
      title: "Студияның артында кім тұр",
      text: "Mirelli Studio-ны негізін қалаушы жүргізеді, ол өзі де әзірлеуші. Жүйеңізді жасайтын адаммен тікелей сөйлесесіз.",
      point1: "Әзірлеушімен тікелей байланыс", point2: "Менеджерлерсіз жылдам шешімдер", point3: "Нәтижеге бір адам жауап береді",
      contract: "Шарт және төлем", owner: "Негізін қалаушы және әзірлеуші, ірі IT-компанияларда көп жылғы жұмыс тәжірибесі бар",
    },
    cases: { title: "Жобалар", demoTag: "Мысал деректері бар демо-сайт. Атауы жоба жасалған кездегі атау.", sub: "Нақты клиенттер үшін жасалған жұмыс істейтін жүйелер, мұнда мысал деректерімен көрсетілген. Кез келгенін ашып көріңіз.", highlight: "Бір мейрамхана желісінде шамамен 100 сағат қолмен жұмыс босатылды.", sector: "Сала", changed: "Не өзгерді" },
  },
};
