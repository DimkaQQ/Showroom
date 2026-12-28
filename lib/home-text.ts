import type { Lang } from "./i18n";

// All copy of the home page and of /price/. The FAQ here is also what jsonLdFor() publishes, so the two never differ.
type Pair = { t: string; d: string };
export type HomeText = {
  h1: [string, string];
  lead: string;
  cta: string;
  see: string;
  nav: { work: string; custom: string; process: string; faq: string };
  work: { title: string; sub: string; rest: Pair & { soon: string }; service: Pair; tg: Pair; demoAlt: string };
  custom: { title: string; text: string; list: Pair[]; caseTitle: string; caseText: string; faster: string; less: string };
  process: { title: string; steps: Pair[] };
  faq: { title: string; items: { q: string; a: string }[] };
  projects: string;
  price: { title: string; description: string };
};

export const homeText: Record<Lang, HomeText> = {
  ru: {
    h1: ["Строим цифровые системы,", "на которых держится бизнес"],
    lead: "Для ресторанов, салонов, школ и складов. Заказы, запись и продажи идут сами, а вы видите деньги в реальном времени.",
    cta: "Обсудить проект",
    see: "Смотреть решения",
    nav: { work: "Решения", custom: "Под ваш процесс", process: "Как работаем", faq: "Вопросы" },
    work: {
      title: "Попробуйте на своём бизнесе",
      sub: "Выберите своё дело: увидите пример, цену и срок. Или сразу откройте демо и нажмите всё сами.",
      rest: { t: "Ресторан, который не теряет заказы", d: "Гость выбирает и платит со своего телефона. Кухня видит заказ сразу, стоп-лист обновляется в меню, а выручка видна в течение дня.", soon: "Скоро: Telegram-бот, который сам передаёт заказы в кассовую программу iiko." },
      service: { t: "Расписание без пустых окон", d: "Клиент записывается сам в любое время. Система напоминает о визите, а отменённое время предлагает следующему в очереди." },
      tg: { t: "Бизнес внутри Telegram", d: "Магазин, обучение, закрытый клуб. Клиент покупает там, где уже общается, и ничего не устанавливает." },
      demoAlt: "Экран демо",
    },
    custom: {
      title: "Проектируем под ваш процесс",
      text: "Когда готовых программ мало, а таблиц уже слишком много, мы собираем одну систему вокруг того, как работает ваша компания.",
      list: [
        { t: "Управление компанией", d: "Заказы, склад, финансы и сотрудники в одном месте, с правами для каждой роли." },
        { t: "Сервисы для клиентов", d: "Личные кабинеты, оплата, бронирование, торговые площадки." },
        { t: "Связь ваших программ", d: "Касса, бухгалтерия и CRM обмениваются данными без ручного ввода." },
        { t: "Сайты", d: "Быстрые страницы, которые понятно объясняют, почему выбрать вас, и приводят заявки." },
      ],
      caseTitle: "DizelTrade, поставки топлива",
      caseText: "Автопарк, отгрузки, долги клиентов и финансы в одной системе.",
      faster: "быстрее оформление",
      less: "меньше времени на бухгалтерию и документы",
    },
    process: {
      title: "От разговора до запуска",
      steps: [
        { t: "Разбираем процесс", d: "Смотрим, где уходят время и деньги. Письменно фиксируем состав работ и стоимость." },
        { t: "Строим и показываем", d: "Каждую неделю вы открываете рабочую версию и решаете, что дальше." },
        { t: "Запускаем и ведём", d: "Размещаем систему, показываем команде, как с ней работать, и остаёмся на поддержке." },
      ],
    },
    faq: {
      title: "Вопросы до старта",
      items: [
        { q: "Сколько стоит проект и сколько занимает?", a: "Зависит от состава работ, срок от 1 недели. После первого разговора вы получаете письменную оценку с фиксированным составом, и только потом начинается работа. Ориентиры есть на странице «Цены»." },
        { q: "Можно взять готовое решение и доработать?", a: "Да. Ресторан, запись и Telegram уже собраны как основа. Мы добавляем ваш бренд, ваши правила и нужные подключения, поэтому запуск проходит быстрее, чем с нуля." },
        { q: "Подключите к тому, чем мы уже пользуемся?", a: "Да. Кассы, бухгалтерия, платежи, CRM, мессенджеры: если у программы есть способ обмена данными, мы её подключим. Проверяем это до договора." },
        { q: "Как устроены договор и оплата?", a: "Можно начать с малого: за 1-2 недели соберём пробную версию, и её цена засчитывается в проект. И пробная версия, и сам проект оплачиваются в два этапа: 50% до начала работы и 50% после сдачи. Если мы опоздаем больше чем на 3 дня от срока в договоре, вернём деньги. В договоре прописаны состав работ, срок, цена и обязательства сторон, его подписывают до начала." },
        { q: "Нужно ли разбираться в IT?", a: "Нет. Расскажите своими словами, что занимает время и где теряются клиенты. Мы предложим самый простой вариант, который решает задачу." },
        { q: "Что будет после запуска?", a: "Мы размещаем систему, следим за её работой, а если что-то сломалось, чиним в течение 24 часов. Документация к системе остаётся у вас." },
        { q: "Чьи будут код, база и бот?", a: "База данных и бот ваши. Код остаётся нашим, вы пользуетесь им по лицензии. Копию базы отдадим по запросу в любой момент." },
        { q: "Что, если мы перестанем платить за поддержку?", a: "В поддержку входит и размещение на нашем сервере, поэтому без неё система останавливается. Можно оплатить перенос на ваш сервер, и она продолжит работать там. Если переноса нет, мы храним проект 12 месяцев и в этот срок можем его восстановить. Дальше только по договорённости." },
      ],
    },
    projects: "Проекты",
    price: { title: "Сколько стоит система, сайт или Telegram-бот | Mirelli Studio", description: "Ориентиры по ценам и срокам на системы для бизнеса, сайты, онлайн-запись и Telegram-ботов. Калькулятор показывает, сколько стоит ручная работа сейчас." },
  },
  kk: {
    h1: ["Бизнеске тірек болатын", "цифрлық жүйелер құрамыз"],
    lead: "Мейрамхана, салон, мектеп және қоймаларға. Тапсырыс, жазылу және сату өзі жүреді, ал сіз ақшаны нақты уақытта көресіз.",
    cta: "Жобаны талқылау",
    see: "Шешімдерді көру",
    nav: { work: "Шешімдер", custom: "Сіздің процеске", process: "Қалай жұмыс істейміз", faq: "Сұрақтар" },
    work: {
      title: "Өз бизнесіңізде байқап көріңіз",
      sub: "Өз ісіңізді таңдаңыз: мысалын, бағасын және мерзімін көресіз. Немесе бірден демо ашып, бәрін өзіңіз басып көріңіз.",
      rest: { t: "Тапсырыс жоғалтпайтын мейрамхана", d: "Қонақ телефонынан таңдап, төлейді. Ас үй тапсырысты бірден көреді, стоп-лист мәзірде жаңарады, ал түсім күн бойы көз алдыңызда.", soon: "Жақында: тапсырысты iiko касса бағдарламасына өзі жіберетін Telegram-бот." },
      service: { t: "Бос уақыты жоқ кесте", d: "Клиент кез келген уақытта өзі жазылады. Жүйе келетінін еске салады, ал босаған уақытты кезектегі келесі адамға ұсынады." },
      tg: { t: "Telegram ішіндегі бизнес", d: "Дүкен, оқу курсы, жабық клуб. Клиент өзі сөйлесіп жүрген жерден сатып алады және ештеңе орнатпайды." },
      demoAlt: "Демо экраны",
    },
    custom: {
      title: "Сіздің процеске арнап жобалаймыз",
      text: "Дайын бағдарлама жетпей, кесте тым көбейіп кеткенде, компанияңыздың жұмыс тәртібіне сай бір жүйе жинаймыз.",
      list: [
        { t: "Компанияны басқару", d: "Тапсырыс, қойма, қаржы және қызметкерлер бір жерде, әр рөлдің өз құқығы бар." },
        { t: "Клиенттерге арналған сервистер", d: "Жеке кабинет, төлем, брондау, сауда алаңдары." },
        { t: "Бағдарламаларды байланыстыру", d: "Касса, бухгалтерия және CRM дерекпен өзі алмасады, қолмен енгізудің қажеті жоқ." },
        { t: "Сайттар", d: "Неге сізді таңдау керегін түсінікті айтып, өтінім әкелетін жылдам беттер." },
      ],
      caseTitle: "DizelTrade, жанармай жеткізу",
      caseText: "Автопарк, жөнелту, клиент қарыздары және қаржы бір жүйеде.",
      faster: "рәсімдеу жылдамдады",
      less: "бухгалтерия мен құжаттарға кететін уақыт азайды",
    },
    process: {
      title: "Әңгімеден іске қосуға дейін",
      steps: [
        { t: "Процесті талдаймыз", d: "Уақыт пен ақша қайда кетіп жатқанын қараймыз. Жұмыс құрамы мен құнын жазбаша бекітеміз." },
        { t: "Жасап, көрсетеміз", d: "Апта сайын жұмыс істейтін нұсқаны ашып, әрі қарай не істейтінін шешесіз." },
        { t: "Іске қосып, қолдаймыз", d: "Жүйені орналастырамыз, командаға қалай жұмыс істеу керегін көрсетеміз және қолдауда қаламыз." },
      ],
    },
    faq: {
      title: "Бастамас бұрынғы сұрақтар",
      items: [
        { q: "Жоба қанша тұрады және қанша уақыт алады?", a: "Жұмыс құрамына байланысты, мерзімі 1 аптадан басталады. Алғашқы әңгімеден кейін құрамы бекітілген жазбаша баға аласыз, жұмыс содан кейін ғана басталады. Шамамен бағалар «Бағалар» бетінде." },
        { q: "Дайын шешімді алып, бейімдеуге бола ма?", a: "Иә. Мейрамхана, жазылу және Telegram негізі дайын. Біз сіздің брендті, ережелерді және қажетті қосылымдарды қосамыз, сондықтан нөлден бастағаннан тезірек іске қосылады." },
        { q: "Қазір қолданып жүрген бағдарламаларға қосасыз ба?", a: "Иә. Касса, бухгалтерия, төлем, CRM, мессенджерлер: бағдарламада дерек алмасу жолы болса, қосамыз. Мұны келісімшартқа дейін тексереміз." },
        { q: "Келісімшарт пен төлем қалай жүреді?", a: "Кішіден бастауға болады: 1-2 аптада сынақ нұсқасын жасаймыз, оның бағасы жобаның құнына кіреді. Сынақ нұсқасы да, жобаның өзі де екі бөлікпен төленеді: 50% жұмыс басталғанға дейін, 50% тапсырылғаннан кейін. Келісімшарттағы мерзімнен 3 күннен артық кешіксек, ақшаны қайтарамыз. Келісімшартта жұмыс құрамы, мерзімі, бағасы және екі жақтың міндеттері жазылады, оған жұмыс басталғанға дейін қол қойылады." },
        { q: "IT-ді түсіну керек пе?", a: "Жоқ. Уақытты не алатынын және клиент қай жерде жоғалатынын өз сөзіңізбен айтыңыз. Біз мәселені шешетін ең қарапайым нұсқаны ұсынамыз." },
        { q: "Іске қосқаннан кейін не болады?", a: "Жүйені орналастырамыз, жұмысын бақылаймыз, ал бірдеңе бұзылса, 24 сағат ішінде түзетеміз. Жүйенің құжаттамасы сізде қалады." },
        { q: "Код, дерекқор және бот кімдікі болады?", a: "Дерекқор мен бот сіздікі. Код бізде қалады, сіз оны лицензия бойынша пайдаланасыз. Дерекқордың көшірмесін сұрасаңыз, кез келген уақытта береміз." },
        { q: "Қолдау ақысын төлеуді тоқтатсақ, не болады?", a: "Қолдауға жүйені біздің серверде орналастыру да кіреді, сондықтан онсыз жүйе тоқтайды. Өз серверіңізге көшіруге ақы төлесеңіз, жүйе сонда жұмысын жалғастырады. Көшірмесеңіз, жобаны 12 ай сақтаймыз, осы мерзімде оны қалпына келтіре аламыз. Одан кейін тек екі жақтың келісімімен." },
      ],
    },
    projects: "Жобалар",
    price: { title: "Жүйе, сайт немесе Telegram-бот қанша тұрады | Mirelli Studio", description: "Бизнеске арналған жүйелер, сайттар, онлайн жазылу және Telegram-боттардың шамамен бағасы мен мерзімі. Калькулятор қол еңбегі қазір қанша тұратынын көрсетеді." },
  },
  en: {
    h1: ["We build the digital systems", "your business runs on"],
    lead: "For restaurants, salons, schools and warehouses. Orders, bookings and sales run themselves, and you see the money live.",
    cta: "Discuss a project",
    see: "See the solutions",
    nav: { work: "Solutions", custom: "Built around you", process: "How we work", faq: "Questions" },
    work: {
      title: "Try it on your own business",
      sub: "Pick your trade to see an example, the price and the timing. Or open a demo right away and try everything yourself.",
      rest: { t: "A restaurant that never loses an order", d: "Guests choose and pay on their own phone. The kitchen sees the order at once, sold-out dishes leave the menu, and takings are visible all day.", soon: "Coming: a Telegram bot that passes orders straight to the iiko till software." },
      service: { t: "A schedule without empty slots", d: "Clients book themselves at any hour. The system reminds them of the visit and offers a cancelled slot to the next person in line." },
      tg: { t: "A business inside Telegram", d: "A shop, a course, a private club. Clients buy where they already talk, with nothing to install." },
      demoAlt: "Demo screen",
    },
    custom: {
      title: "Designed around your process",
      text: "When off-the-shelf software is not enough and there are already too many spreadsheets, we build one system around the way your company works.",
      list: [
        { t: "Running the company", d: "Orders, stock, finance and staff in one place, with access rights for every role." },
        { t: "Services for your clients", d: "Client accounts, payments, bookings, marketplaces." },
        { t: "Connecting your software", d: "Till, accounting and CRM exchange data with no retyping." },
        { t: "Websites", d: "Fast pages that make clear why to choose you, and bring enquiries." },
      ],
      caseTitle: "DizelTrade, fuel supply",
      caseText: "Fleet, shipments, client debts and finance in one system.",
      faster: "faster processing",
      less: "less time on accounting and documents",
    },
    process: {
      title: "From first talk to launch",
      steps: [
        { t: "We study the process", d: "We find where time and money go, then put the scope and the price in writing." },
        { t: "We build and show", d: "Every week you open a working version and decide what comes next." },
        { t: "We launch and look after it", d: "We host the system, show your team how to use it and stay on for support." },
      ],
    },
    faq: {
      title: "Before we start",
      items: [
        { q: "How much does a project cost and how long does it take?", a: "It depends on the scope, starting from 1 week. After a first conversation you get a written estimate with a fixed scope, and only then does work begin. The Pricing page has indicative ranges." },
        { q: "Can we take a ready solution and adapt it?", a: "Yes. The restaurant, booking and Telegram systems already exist as a base. We add your brand, your rules and the connections you need, so launch is quicker than starting from zero." },
        { q: "Will it connect to what we already use?", a: "Yes. Tills, accounting, payments, CRM, messengers: if the software has a way to exchange data, we connect it. We check this before you sign." },
        { q: "How do the contract and payment work?", a: "You can start small: in 1-2 weeks we build a trial version, and its price counts towards the project. Both the trial version and the project are paid in two parts: 50% before work starts and 50% on delivery. If we are more than 3 days late against the date in the contract, we refund your money. The contract states the scope, the deadline, the price and what each side is responsible for, and it is signed before any work starts." },
        { q: "Do I need to understand IT?", a: "No. Tell us in your own words what takes up time and where clients get lost. We suggest the simplest option that solves it." },
        { q: "What happens after launch?", a: "We host the system, watch over it and fix breakdowns within 24 hours. The documentation of the system stays with you." },
        { q: "Who owns the code, the database and the bot?", a: "The database and the bot are yours. The code stays ours, and you use it under a licence. You can ask for a copy of the database at any time." },
        { q: "What if we stop paying for support?", a: "Support includes hosting on our server, so without it the system stops. You can pay for a move to your own server, and it keeps running there. If you don't, we keep the project for 12 months and can restore it within that time. After that, only by agreement." },
      ],
    },
    projects: "Projects",
    price: { title: "What a business system, website or Telegram bot costs | Mirelli Studio", description: "Indicative prices and timelines for business systems, websites, online booking and Telegram bots. The calculator shows what manual work costs you today." },
  },
  de: {
    h1: ["Wir bauen digitale Systeme,", "auf denen Ihr Geschäft läuft"],
    lead: "Für Restaurants, Salons, Schulen und Lager. Bestellungen, Termine und Verkauf laufen von selbst, und Sie sehen Ihre Zahlen in Echtzeit.",
    cta: "Projekt besprechen",
    see: "Lösungen ansehen",
    nav: { work: "Lösungen", custom: "Nach Maß", process: "Ablauf", faq: "Fragen" },
    work: {
      title: "Testen Sie es an Ihrem Betrieb",
      sub: "Wählen Sie Ihre Branche: Sie sehen ein Beispiel, den Preis und die Dauer. Oder öffnen Sie gleich eine Demo, sie ist auf Englisch.",
      rest: { t: "Ein Restaurant, das keine Bestellung verliert", d: "Gäste wählen und bezahlen am eigenen Handy. Die Küche sieht die Bestellung sofort, Ausverkauftes verschwindet aus der Karte, der Umsatz ist den ganzen Tag sichtbar.", soon: "Demnächst: ein Telegram-Bot, der Bestellungen direkt an die Kassensoftware iiko übergibt." },
      service: { t: "Ein Kalender ohne Lücken", d: "Kunden buchen selbst, zu jeder Uhrzeit. Das System erinnert an den Termin und bietet abgesagte Zeiten der nächsten Person auf der Warteliste an." },
      tg: { t: "Ihr Geschäft in Telegram", d: "Shop, Kurs, geschlossener Club. Kunden kaufen dort, wo sie ohnehin schreiben, ohne etwas zu installieren." },
      demoAlt: "Demo-Ansicht",
    },
    custom: {
      title: "Entwickelt für Ihre Abläufe",
      text: "Wenn Standardsoftware nicht reicht und es schon zu viele Tabellen gibt, bauen wir ein System rund um die Arbeitsweise Ihres Unternehmens.",
      list: [
        { t: "Unternehmenssteuerung", d: "Aufträge, Lager, Finanzen und Personal an einem Ort, mit Rechten für jede Rolle." },
        { t: "Dienste für Ihre Kunden", d: "Kundenkonten, Zahlungen, Buchungen, Marktplätze." },
        { t: "Verbindung Ihrer Programme", d: "Kasse, Buchhaltung und CRM tauschen Daten ohne Abtippen aus." },
        { t: "Websites", d: "Schnelle Seiten, die klar zeigen, warum man Sie wählen sollte, und Anfragen bringen." },
      ],
      caseTitle: "DizelTrade, Kraftstofflieferung",
      caseText: "Fuhrpark, Lieferungen, offene Posten und Finanzen in einem System.",
      faster: "schnellere Abwicklung",
      less: "weniger Zeit für Buchhaltung und Dokumente",
    },
    process: {
      title: "Vom Gespräch bis zum Start",
      steps: [
        { t: "Wir analysieren den Ablauf", d: "Wir sehen, wo Zeit und Geld verloren gehen, und halten Umfang und Preis schriftlich fest." },
        { t: "Wir bauen und zeigen", d: "Jede Woche öffnen Sie eine funktionierende Version und entscheiden, wie es weitergeht." },
        { t: "Wir starten und betreuen", d: "Wir hosten das System, zeigen Ihrem Team die Bedienung und bleiben als Support an Ihrer Seite." },
      ],
    },
    faq: {
      title: "Fragen vor dem Start",
      items: [
        { q: "Was kostet ein Projekt und wie lange dauert es?", a: "Das hängt vom Umfang ab, die Dauer beginnt bei 1 Woche. Nach dem ersten Gespräch erhalten Sie ein schriftliches Angebot mit festem Umfang, erst dann beginnt die Arbeit. Richtwerte stehen auf der Preisseite." },
        { q: "Können wir eine fertige Lösung anpassen lassen?", a: "Ja. Restaurant, Terminbuchung und Telegram gibt es bereits als Grundlage. Wir ergänzen Ihre Marke, Ihre Regeln und die nötigen Anbindungen, daher geht es schneller als bei null." },
        { q: "Lässt sich das mit unseren Programmen verbinden?", a: "Ja. Kasse, Buchhaltung, Zahlungen, CRM, Messenger: Wenn ein Programm Daten austauschen kann, binden wir es an. Das prüfen wir vor Vertragsabschluss." },
        { q: "Wie laufen Vertrag und Zahlung ab?", a: "Sie können klein anfangen: In 1-2 Wochen bauen wir eine Testversion, ihr Preis wird auf das Projekt angerechnet. Testversion und Projekt zahlen Sie jeweils in zwei Teilen: 50% vor Beginn und 50% nach der Übergabe. Liefern wir mehr als 3 Tage nach dem Termin im Vertrag, erhalten Sie Ihr Geld zurück. Im Vertrag stehen Umfang, Termin, Preis und die Pflichten beider Seiten. Er wird vor Arbeitsbeginn unterschrieben." },
        { q: "Muss ich mich mit IT auskennen?", a: "Nein. Erzählen Sie in eigenen Worten, was Zeit kostet und wo Kunden verloren gehen. Wir schlagen die einfachste Lösung vor." },
        { q: "Was passiert nach dem Start?", a: "Wir hosten das System, behalten es im Blick und beheben Ausfälle innerhalb von 24 Stunden. Die Dokumentation des Systems bleibt bei Ihnen." },
        { q: "Wem gehören Code, Datenbank und Bot?", a: "Datenbank und Bot gehören Ihnen. Der Code bleibt unser Eigentum, Sie nutzen ihn mit einer Lizenz. Eine Kopie der Datenbank erhalten Sie jederzeit auf Anfrage." },
        { q: "Was passiert, wenn wir den Support nicht mehr bezahlen?", a: "Zum Support gehört das Hosting auf unserem Server, ohne ihn wird das System abgeschaltet. Gegen Bezahlung ziehen wir es auf Ihren Server um, dort läuft es weiter. Andernfalls bewahren wir das Projekt 12 Monate auf und können es in dieser Zeit wiederherstellen. Danach nur nach Vereinbarung." },
      ],
    },
    projects: "Projekte",
    price: { title: "Was kosten System, Website oder Telegram-Bot | Mirelli Studio", description: "Richtpreise und Zeiten für Unternehmenssoftware, Websites, Online-Buchung und Telegram-Bots. Der Rechner zeigt, was Handarbeit Sie heute kostet." },
  },
  fr: {
    h1: ["Des systèmes numériques", "qui portent votre entreprise"],
    lead: "Pour restaurants, salons, écoles et entrepôts. Commandes, rendez-vous et ventes avancent seuls, et vous voyez l'argent en temps réel.",
    cta: "Parler du projet",
    see: "Voir les solutions",
    nav: { work: "Solutions", custom: "Sur mesure", process: "Méthode", faq: "Questions" },
    work: {
      title: "Essayez avec votre entreprise",
      sub: "Choisissez votre activité : vous verrez un exemple, le prix et le délai. Ou ouvrez tout de suite une démo, elle est en anglais.",
      rest: { t: "Un restaurant qui ne perd aucune commande", d: "Le client choisit et paie sur son téléphone. La cuisine voit la commande aussitôt, les plats épuisés quittent la carte et la recette se lit toute la journée.", soon: "Bientôt : un bot Telegram qui transmet les commandes au logiciel de caisse iiko." },
      service: { t: "Un planning sans créneaux vides", d: "Le client réserve seul, à toute heure. Le système rappelle le rendez-vous et propose le créneau annulé à la personne suivante." },
      tg: { t: "Votre activité dans Telegram", d: "Boutique, formation, club privé. Le client achète là où il discute déjà, sans rien installer." },
      demoAlt: "Écran de démo",
    },
    custom: {
      title: "Conçu autour de votre fonctionnement",
      text: "Quand les logiciels standards ne suffisent plus et que les tableaux se multiplient, nous construisons un seul système autour de votre façon de travailler.",
      list: [
        { t: "Pilotage de l'entreprise", d: "Commandes, stock, finances et équipe au même endroit, avec des droits pour chaque rôle." },
        { t: "Services pour vos clients", d: "Espaces clients, paiement, réservation, places de marché." },
        { t: "Liaison de vos logiciels", d: "Caisse, comptabilité et CRM échangent les données sans ressaisie." },
        { t: "Sites web", d: "Des pages rapides qui montrent clairement pourquoi vous choisir et amènent des demandes." },
      ],
      caseTitle: "DizelTrade, livraison de carburant",
      caseText: "Flotte, livraisons, créances clients et finances dans un seul système.",
      faster: "de rapidité en plus au traitement",
      less: "de temps en moins pour la comptabilité et les documents",
    },
    process: {
      title: "Du premier échange au lancement",
      steps: [
        { t: "Nous étudions le processus", d: "Nous repérons où partent le temps et l'argent, puis nous fixons par écrit le périmètre et le prix." },
        { t: "Nous construisons et montrons", d: "Chaque semaine, vous ouvrez une version qui fonctionne et décidez de la suite." },
        { t: "Nous lançons et suivons", d: "Nous hébergeons le système, formons votre équipe à son usage et assurons le support." },
      ],
    },
    faq: {
      title: "Avant de commencer",
      items: [
        { q: "Combien coûte un projet et combien de temps prend-il ?", a: "Cela dépend du périmètre, à partir d'une semaine. Après un premier échange, vous recevez une estimation écrite au périmètre fixe, et le travail ne commence qu'ensuite. La page Tarifs donne des repères." },
        { q: "Peut-on adapter une solution existante ?", a: "Oui. Les systèmes restaurant, réservation et Telegram existent déjà comme base. Nous ajoutons votre marque, vos règles et les connexions utiles, le lancement est donc plus rapide." },
        { q: "Est-ce compatible avec nos logiciels ?", a: "Oui. Caisse, comptabilité, paiement, CRM, messageries : si le logiciel peut échanger des données, nous le connectons. Nous le vérifions avant la signature." },
        { q: "Comment se passent le contrat et le paiement ?", a: "Vous pouvez commencer petit : en 1-2 semaines, nous construisons une version d'essai, dont le prix est déduit du projet. La version d'essai comme le projet se paient en deux fois : 50 % avant le début et 50 % à la livraison. Si nous avons plus de 3 jours de retard sur la date du contrat, nous vous remboursons. Le contrat fixe le périmètre, le délai, le prix et les obligations de chacun. Il est signé avant le début des travaux." },
        { q: "Faut-il s'y connaître en informatique ?", a: "Non. Dites avec vos mots ce qui prend du temps et où vous perdez des clients. Nous proposons la solution la plus simple." },
        { q: "Que se passe-t-il après le lancement ?", a: "Nous hébergeons le système, le surveillons et réparons les pannes sous 24 heures. La documentation du système reste chez vous." },
        { q: "À qui appartiennent le code, la base et le bot ?", a: "La base de données et le bot sont à vous. Le code reste le nôtre, vous l'utilisez sous licence. Une copie de la base vous est remise sur demande, à tout moment." },
        { q: "Et si nous arrêtons de payer le support ?", a: "Le support comprend l'hébergement sur notre serveur : sans lui, le système s'arrête. Vous pouvez payer son transfert sur votre propre serveur, où il continue de fonctionner. Sinon, nous conservons le projet 12 mois et pouvons le rétablir pendant cette période. Ensuite, uniquement d'un commun accord." },
      ],
    },
    projects: "Projets",
    price: { title: "Prix d'un système, d'un site ou d'un bot Telegram | Mirelli Studio", description: "Prix et délais indicatifs pour logiciels métier, sites web, réservation en ligne et bots Telegram. Le calculateur montre ce que coûte le travail manuel." },
  },
  sk: {
    h1: ["Staviame digitálne systémy,", "na ktorých stojí vaša firma"],
    lead: "Pre reštaurácie, salóny, školy a sklady. Objednávky, rezervácie a predaj bežia samy a vy vidíte peniaze v reálnom čase.",
    cta: "Prebrať projekt",
    see: "Pozrieť riešenia",
    nav: { work: "Riešenia", custom: "Na mieru", process: "Ako pracujeme", faq: "Otázky" },
    work: {
      title: "Vyskúšajte to na svojej firme",
      sub: "Vyberte si odbor: uvidíte príklad, cenu a trvanie. Alebo si hneď otvorte ukážku, je v angličtine.",
      rest: { t: "Reštaurácia, ktorá nestráca objednávky", d: "Hosť si vyberie a zaplatí na svojom telefóne. Kuchyňa vidí objednávku hneď, vypredané jedlá zmiznú z menu a tržby vidíte celý deň.", soon: "Čoskoro: Telegram bot, ktorý posiela objednávky priamo do pokladničného programu iiko." },
      service: { t: "Rozvrh bez prázdnych miest", d: "Klient sa objedná sám v ktorúkoľvek hodinu. Systém mu termín pripomenie a zrušený čas ponúkne ďalšiemu v poradí." },
      tg: { t: "Firma v Telegrame", d: "Obchod, kurz, uzavretý klub. Klient nakupuje tam, kde si už píše, a nič neinštaluje." },
      demoAlt: "Obrazovka ukážky",
    },
    custom: {
      title: "Navrhnuté podľa vašich procesov",
      text: "Keď hotové programy nestačia a tabuliek je už priveľa, postavíme jeden systém podľa toho, ako vaša firma pracuje.",
      list: [
        { t: "Riadenie firmy", d: "Objednávky, sklad, financie a ľudia na jednom mieste, s právami pre každú rolu." },
        { t: "Služby pre klientov", d: "Klientske účty, platby, rezervácie, trhoviská." },
        { t: "Prepojenie vašich programov", d: "Pokladňa, účtovníctvo a CRM si vymieňajú údaje bez prepisovania." },
        { t: "Weby", d: "Rýchle stránky, ktoré jasne ukážu, prečo si vybrať vás, a prinesú dopyty." },
      ],
      caseTitle: "DizelTrade, dodávky paliva",
      caseText: "Vozový park, dodávky, pohľadávky a financie v jednom systéme.",
      faster: "rýchlejšie spracovanie",
      less: "menej času na účtovníctvo a dokumenty",
    },
    process: {
      title: "Od rozhovoru po spustenie",
      steps: [
        { t: "Rozoberieme proces", d: "Zistíme, kam odchádza čas a peniaze, a písomne dohodneme rozsah aj cenu." },
        { t: "Staviame a ukazujeme", d: "Každý týždeň otvoríte funkčnú verziu a rozhodnete, čo ďalej." },
        { t: "Spustíme a staráme sa", d: "Systém prevádzkujeme, ukážeme tímu, ako s ním pracovať, a ostávame na podpore." },
      ],
    },
    faq: {
      title: "Otázky pred začiatkom",
      items: [
        { q: "Koľko stojí projekt a ako dlho trvá?", a: "Závisí od rozsahu, trvá to od 1 týždňa. Po prvom rozhovore dostanete písomný odhad s pevným rozsahom a až potom sa začína pracovať. Orientačné ceny sú na stránke Cenník." },
        { q: "Dá sa upraviť hotové riešenie?", a: "Áno. Reštaurácia, rezervácie a Telegram už existujú ako základ. Doplníme vašu značku, pravidlá a potrebné prepojenia, takže spustenie je rýchlejšie než od nuly." },
        { q: "Prepojíte to s tým, čo už používame?", a: "Áno. Pokladne, účtovníctvo, platby, CRM, messengery: ak si program vie vymieňať údaje, pripojíme ho. Overíme to pred podpisom." },
        { q: "Ako je to so zmluvou a platbou?", a: "Môžete začať v malom: za 1-2 týždne pripravíme skúšobnú verziu a jej cena sa započíta do projektu. Skúšobná verzia aj projekt sa platia na dvakrát: 50 % pred začiatkom a 50 % po odovzdaní. Ak sa oneskoríme o viac ako 3 dni oproti termínu v zmluve, vrátime vám peniaze. V zmluve je rozsah prác, termín, cena a povinnosti oboch strán. Podpisuje sa pred začiatkom práce." },
        { q: "Musím rozumieť IT?", a: "Nie. Povedzte vlastnými slovami, čo vám berie čas a kde strácate klientov. Navrhneme najjednoduchšie riešenie." },
        { q: "Čo bude po spustení?", a: "Systém prevádzkujeme, sledujeme a poruchy opravíme do 24 hodín. Dokumentácia k systému zostáva vám." },
        { q: "Komu patrí kód, databáza a bot?", a: "Databáza a bot sú vaše. Kód zostáva náš, používate ho na základe licencie. Kópiu databázy dostanete na požiadanie kedykoľvek." },
        { q: "Čo ak prestaneme platiť za podporu?", a: "Podpora zahŕňa aj prevádzku na našom serveri, preto sa bez nej systém zastaví. Môžete zaplatiť presun na vlastný server a systém tam pobeží ďalej. Ak nie, projekt uchováme 12 mesiacov a v tomto čase ho vieme obnoviť. Potom už len po vzájomnej dohode." },
      ],
    },
    projects: "Projekty",
    price: { title: "Koľko stojí systém, web alebo Telegram bot | Mirelli Studio", description: "Orientačné ceny a termíny pre firemné systémy, weby, online rezervácie a Telegram boty. Kalkulačka ukáže, koľko vás dnes stojí ručná práca." },
  },
  cs: {
    h1: ["Stavíme digitální systémy,", "na kterých stojí vaše firma"],
    lead: "Pro restaurace, salony, školy a sklady. Objednávky, rezervace a prodej běží samy a vy vidíte peníze v reálném čase.",
    cta: "Probrat projekt",
    see: "Prohlédnout řešení",
    nav: { work: "Řešení", custom: "Na míru", process: "Jak pracujeme", faq: "Otázky" },
    work: {
      title: "Vyzkoušejte to na své firmě",
      sub: "Vyberte si obor: uvidíte příklad, cenu a dobu. Nebo si hned otevřete ukázku, je v angličtině.",
      rest: { t: "Restaurace, která neztrácí objednávky", d: "Host si vybere a zaplatí na svém telefonu. Kuchyně vidí objednávku hned, vyprodaná jídla zmizí z menu a tržby vidíte celý den.", soon: "Brzy: Telegram bot, který posílá objednávky přímo do pokladního programu iiko." },
      service: { t: "Rozvrh bez prázdných míst", d: "Klient se objedná sám v kteroukoli hodinu. Systém mu termín připomene a zrušený čas nabídne dalšímu v pořadí." },
      tg: { t: "Firma v Telegramu", d: "Obchod, kurz, uzavřený klub. Klient nakupuje tam, kde si už píše, a nic neinstaluje." },
      demoAlt: "Obrazovka ukázky",
    },
    custom: {
      title: "Navrženo podle vašich procesů",
      text: "Když hotové programy nestačí a tabulek je už příliš, postavíme jeden systém podle toho, jak vaše firma pracuje.",
      list: [
        { t: "Řízení firmy", d: "Objednávky, sklad, finance a lidé na jednom místě, s právy pro každou roli." },
        { t: "Služby pro klienty", d: "Klientské účty, platby, rezervace, tržiště." },
        { t: "Propojení vašich programů", d: "Pokladna, účetnictví a CRM si vyměňují data bez přepisování." },
        { t: "Weby", d: "Rychlé stránky, které jasně ukážou, proč si vybrat vás, a přinesou poptávky." },
      ],
      caseTitle: "DizelTrade, dodávky paliva",
      caseText: "Vozový park, dodávky, pohledávky a finance v jednom systému.",
      faster: "rychlejší zpracování",
      less: "méně času na účetnictví a dokumenty",
    },
    process: {
      title: "Od rozhovoru po spuštění",
      steps: [
        { t: "Rozebereme proces", d: "Zjistíme, kam mizí čas a peníze, a písemně dohodneme rozsah i cenu." },
        { t: "Stavíme a ukazujeme", d: "Každý týden otevřete funkční verzi a rozhodnete, co dál." },
        { t: "Spustíme a staráme se", d: "Systém provozujeme, ukážeme týmu, jak s ním pracovat, a zůstáváme na podpoře." },
      ],
    },
    faq: {
      title: "Otázky před začátkem",
      items: [
        { q: "Kolik stojí projekt a jak dlouho trvá?", a: "Záleží na rozsahu, trvá to od 1 týdne. Po prvním rozhovoru dostanete písemný odhad s pevným rozsahem a teprve pak se začíná pracovat. Orientační ceny jsou na stránce Ceník." },
        { q: "Dá se upravit hotové řešení?", a: "Ano. Restaurace, rezervace a Telegram už existují jako základ. Doplníme vaši značku, pravidla a potřebná propojení, takže spuštění je rychlejší než od nuly." },
        { q: "Propojíte to s tím, co už používáme?", a: "Ano. Pokladny, účetnictví, platby, CRM, messengery: pokud si program umí vyměňovat data, připojíme ho. Ověříme to před podpisem." },
        { q: "Jak je to se smlouvou a platbou?", a: "Můžete začít v malém: za 1-2 týdny připravíme zkušební verzi a její cena se započítá do projektu. Zkušební verze i projekt se platí na dvakrát: 50 % před začátkem a 50 % po předání. Pokud se opozdíme o více než 3 dny oproti termínu ve smlouvě, vrátíme vám peníze. Ve smlouvě je rozsah prací, termín, cena a povinnosti obou stran. Podepisuje se před začátkem práce." },
        { q: "Musím rozumět IT?", a: "Ne. Řekněte vlastními slovy, co vám bere čas a kde ztrácíte klienty. Navrhneme nejjednodušší řešení." },
        { q: "Co bude po spuštění?", a: "Systém provozujeme, sledujeme a poruchy opravíme do 24 hodin. Dokumentace k systému zůstává vám." },
        { q: "Komu patří kód, databáze a bot?", a: "Databáze a bot jsou vaše. Kód zůstává náš, používáte ho na základě licence. Kopii databáze dostanete na požádání kdykoli." },
        { q: "Co když přestaneme platit za podporu?", a: "Podpora zahrnuje i provoz na našem serveru, proto se bez ní systém zastaví. Můžete zaplatit přesun na vlastní server a systém tam poběží dál. Pokud ne, projekt uchováme 12 měsíců a v této době ho umíme obnovit. Potom už jen po vzájemné dohodě." },
      ],
    },
    projects: "Projekty",
    price: { title: "Kolik stojí systém, web nebo Telegram bot | Mirelli Studio", description: "Orientační ceny a termíny pro firemní systémy, weby, online rezervace a Telegram boty. Kalkulačka ukáže, kolik vás dnes stojí ruční práce." },
  },
};
