import type { Lang } from "./i18n";
import { de } from "./translations.de";
import { fr } from "./translations.fr";
import { sk } from "./translations.sk";
import { cs } from "./translations.cs";
import { kk } from "./translations.kk";

const en = {
  meta: {
    title: "Software and Websites for Businesses | Mirelli Studio",
    description:
      "Websites, online booking, simple business systems and Telegram bots for businesses worldwide, built and kept running. Live demos to try.",
    ogAlt: "Mirelli Studio — software and websites for businesses",
  },
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    contact: "Contact",
    langLabel: "Language",
    skip: "Skip to content",
    pause: "Pause motion",
    play: "Resume motion",
  },
  hero: {
    descriptor: "Software and websites for businesses",
    lead:
      "Tell us where your business loses time: bookings, orders, spreadsheets, a website that brings no enquiries. We build the solution, connect it to the tools you already use and keep it running. Below are live examples you can open and explore.",
    viewWork: "See examples",
    statClients: "Clients served",
    statYears: "Years in business",
    statDemos: "Live demos",
  },
  showroom: {
    title: "Examples you can try",
    subtitle:
      "These are working systems running on sample data, not screenshots. Open one and explore it to see how a system for your business could look. Each one was built for a real client.",
    explore: "Open the demo",
    caseStudy: "More details",
    tryOff: "Try the demo",
    tryOn: "Back to scrolling",
    projects: [
      {
        tagline: "Booking and schedule for services, clinics and salons",
        description: "Clients book themselves, reminders go out on their own and a waiting list fills cancelled slots. Try the live demo as a car service, clinic or salon.",
      },
      {
        tagline: "Smart scheduling for clinics",
        description: "Appointment system for clinics and vets: no-show risk for every visit, automatic reminders, a waiting list that refills cancelled slots and booking that picks the right specialist.",
      },
      {
        tagline: "Bookings, memberships and door access",
        description: "One system for coworkings and clubs: desk and room booking, plans and billing, and door access that follows the rules: paid, booked, in hours.",
      },
      {
        tagline: "Distribution management",
        description:
          "Internal platform for diesel fuel distribution: vehicle fleet, customer receivables, delivery dispatch and financial analytics with role-based access control.",
      },
      {
        tagline: "Car rental marketplace",
        description:
          "Online platform for browsing and booking rental cars. Clean catalogue, booking flow, availability calendar and a simple admin panel for the fleet.",
      },
      {
        tagline: "Trading education",
        description:
          "Interactive platform to learn trading from scratch. Structured courses, quizzes and a live simulator where users practise with virtual capital.",
      },
      {
        tagline: "Launch planning for indie products",
        description:
          "AI-assisted launch planner for indie founders. Describe your audience, get a week-by-week distribution plan across Product Hunt, Reddit, LinkedIn and newsletters, and tick tasks off on a launch board.",
      },
      {
        tagline: "Procurement & price control",
        description:
          "Multi-entity warehouse system for restaurant chains. Inventory, purchase orders, supplier management and automated price verification across venues.",
      },
      {
        tagline: "Energy marketplace",
        description:
          "B2B fuel trading platform for European terminals from Rotterdam to Trieste. Live price reference, P2P marketplace for diesel, gasoline and jet fuel, delivery-cost calculator and Stripe payments.",
      },
      {
        tagline: "Ordering from the phone, kitchen and revenue",
        description: "Guests order and pay on their phone, the kitchen gets the ticket at once and the owner sees revenue all day. Try the live demo with your restaurant's name.",
      },
      {
        tagline: "Staff onboarding & HR",
        description:
          "PWA-based HR platform for restaurant staff. Gamified onboarding with XP and certificates, AI-assisted group chat and daily shift checklists.",
      },
      {
        tagline: "A shop, a course and a club in Telegram",
        description: "Sell goods, run a course and a paid club inside Telegram, and manage it all from one workspace. Live demo with your brand name.",
      },
    ],
  },
  services: {
    title: "What we can do for your business",
    subtitle: "Pick the problem you recognise. Each one can start small and grow later.",
    items: [
      {
        title: "A website that brings enquiries",
        description:
          "A fast site that is easy to read on a phone, shows your work and turns visitors into enquiries: contact form, quote request, online booking. For tradespeople, garages, salons, clinics and shops.",
      },
      {
        title: "Online booking and orders",
        description:
          "Customers book a time, order food or reserve a car without calling. Automatic confirmations and reminders, and a simple calendar for you and your staff.",
      },
      {
        title: "A simple system instead of Excel",
        description:
          "Stock, clients, jobs, trips, invoices: one place instead of spreadsheets, messengers and paper. Built around how your team already works, so nobody needs weeks of training.",
      },
      {
        title: "Connect what you already use",
        description:
          "Accounting, online shop, payments, CRM, legacy software: we connect them so data is entered once and updates automatically, and we automate repetitive data entry.",
      },
      {
        title: "Bots and automation",
        description:
          "A Telegram bot that answers customers, takes orders or sells courses, and automations that send reminders, reports and invoices without anyone having to remember.",
      },
      {
        title: "Hosting, fixes and support",
        description:
          "Fast, reliable servers: we host it, keep it online around the clock, updated and secure, and fix things quickly if something stops working. One point of contact who responds.",
      },
    ],
  },
  process: {
    title: "How it works",
    subtitle: "From your first message to a working system, in plain steps.",
    steps: [
      {
        title: "Tell us the problem",
        description:
          "Describe what slows your business down using the form below, by email or on Telegram. You receive a personal reply, not a template.",
      },
      {
        title: "Estimate and agreement",
        description:
          "Before any work starts, we agree the scope and price in writing in a contract.",
      },
      {
        title: "Build, with weekly previews",
        description:
          "Every week you see a working version and tell us what to change. No long silences, no surprises.",
      },
      {
        title: "Launch and support",
        description:
          "We put it live, train your people if needed and stay available for fixes and next steps.",
      },
    ],
  },
  about: {
    title: "Who you will work with",
    paragraphs: [
      "Mirelli Studio helps businesses around the world with software that fits how they really work: a website that brings enquiries, online booking and orders, a simple system instead of Excel, and the support to keep it all running.",
      "You deal with a person, not a ticket system: you describe the problem, we agree scope and price in writing, and you see a working version every week. We work by contract.",
    ],
    facts: [
      { value: "100+", label: "clients served" },
      { value: "100%", label: "of clients came back with a new idea" },
      { value: "Weekly", label: "you see a working version" },
    ],
  },
  contact: {
    title: "Have a project in mind?",
    description:
      "Describe what you want to build, connect or replace. You get a personal reply with concrete next steps within 24 hours.",
    email: "Email",
  },
  footer: {
    privacy: "Privacy and legal",
    rights: "All rights reserved.",
    built: "Built with Next.js",
  },
  eggs: {
    away: "Psst. Come back.",
    konami: "You found it. Discount: none. Respect: unlimited.",
    sudo: "mirelli is not in the sudoers file. This incident will be reported.",
    four04: "You asked for it.",
    console: "You read the console, so we should talk. Try the Konami code. Or type 404.",
  },
  case: {
    back: "All projects",
    what: "What it does",
    who: "Who it is for",
    builtWith: "Technologies",
    tryDemo: "Open the live demo",
    other: "More projects",
    sample: "The demo runs on sample data.",
  },
  privacy: {
    metaTitle: "Privacy | Mirelli Studio",
    metaDescription: "What this website and its demos do with your data: no cookies, no third-party services, our own visit statistics without names or addresses.",
    title: "Privacy",
    back: "Back to the home page",
    updated: "Last updated: December 2026",
    legalTitle: "Provider",
    legalPrefix: "Services are provided by:",
    sections: [
      {
        title: "Summary",
        body: [
          "This website and the demos set no cookies and load nothing from third-party servers. We keep our own visit statistics, without names or IP addresses. If you leave your contact, it goes into our list of requests.",
        ],
      },
      {
        title: "What the website does",
        body: [
          "Pages are delivered as files and the server keeps no logs with visitors' addresses. The demos run in your browser on made-up data. What you type into them goes nowhere until you send us a request yourself: the business name and your choices in the demo then come with it.",
        ],
      },
      {
        title: "Visit statistics",
        body: [
          "To see what people find useful, our server records which page or demo was opened, how long it was open, which buttons were pressed, the site the visitor came from, the language, the time zone and the type of device.",
          "We do not record the IP address. Together with browser details and a random number that changes every day it is turned into a visitor number that is valid for one day. Records are deleted after a year. The legal basis is our legitimate interest in improving the site. If your browser asks not to be tracked (Do Not Track or Global Privacy Control), no statistics are kept.",
        ],
      },
      {
        title: "If you get in touch",
        body: [
          "If you leave a request in the form or the bot, or write on WhatsApp, Telegram or by email, Mirelli Studio receives your contact, your message and whatever you choose to share. Requests from the form and the bot are stored on our own server, and a notification goes to the studio's Telegram (via Telegram's Bot API).",
          "With a request from the form we see which pages and demos you opened that day, so that we can answer to the point. The details are used to reply and to run the project you discuss, and kept only as long as that needs, or as the law requires for contracts and invoices. We do not sell them or pass them to other companies. If you ask, we delete the request together with the visit history.",
        ],
      },
      {
        title: "Who is responsible",
        body: [
          "Mirelli Studio, operated by Dinmukhammed Altynbek, sole proprietor (ИП ADM), BIN/IIN 040721551748, Kazakhstan. Contact: info@mirelli.eu.", "Contracts with international clients: MoraAgency OÜ, Estonia.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "You can ask to see, correct or delete what is held about you, and you can complain to the data protection authority in your country. Write to the email address above.",
        ],
      },
    ],
  },
};

export type Translations = typeof en;

const ru: Translations = {
  meta: {
    title: "Студия софта и сайтов для бизнеса | Mirelli Studio",
    description:
      "Сайты, онлайн-запись, системы учёта, автоматизация и Telegram-боты для бизнеса по всему миру. Живые примеры можно попробовать.",
    ogAlt: "Mirelli Studio — студия софта и сайтов для бизнеса",
  },
  nav: {
    work: "Работы",
    services: "Услуги",
    process: "Процесс",
    contact: "Контакт",
    langLabel: "Язык",
    skip: "К содержимому",
    pause: "Остановить движение",
    play: "Возобновить движение",
  },
  hero: {
    descriptor: "Софт и сайты для бизнеса",
    lead:
      "Расскажите, что тормозит ваш бизнес: записи, заказы, таблицы, сайт, который не приносит заявок. Мы сделаем решение, подключим его к тому, чем вы уже пользуетесь, и будем поддерживать. Ниже живые примеры, их можно открыть и пощёлкать.",
    viewWork: "Смотреть примеры",
    statClients: "Клиентов",
    statYears: "Лет в деле",
    statDemos: "Живых примеров",
  },
  showroom: {
    title: "Примеры, которые можно попробовать",
    subtitle:
      "Это рабочие системы на тестовых данных, а не картинки. Откройте любую и пощёлкайте, чтобы увидеть, как может выглядеть система для вашего бизнеса. Каждая из них построена для реального клиента.",
    explore: "Открыть демо",
    caseStudy: "Подробнее",
    tryOff: "Потрогать демо",
    tryOn: "Вернуть прокрутку",
    projects: [
      {
        tagline: "Запись и расписание для сервисов, клиник и салонов",
        description: "Клиент записывается сам, напоминания уходят без администратора, а лист ожидания заполняет отменённое время. Демо для автосервиса, клиники и салона.",
      },
      {
        tagline: "Умное расписание для клиник",
        description: "Запись на приём для клиник и ветеринаров: риск неявки по каждому визиту, автоматические напоминания, лист ожидания, который заполняет отменённые окна, и подбор нужного специалиста.",
      },
      {
        tagline: "Бронирование, абонементы и доступ",
        description: "Одна система для коворкингов и клубов: бронирование мест и комнат, тарифы и оплата, а также доступ в двери по правилам: оплачено, забронировано, в рабочее время.",
      },
      {
        tagline: "Управление дистрибуцией",
        description:
          "Внутренняя платформа для дистрибуции дизельного топлива: автопарк, долги клиентов, отгрузки и финансовая аналитика с разграничением прав доступа.",
      },
      {
        tagline: "Маркетплейс аренды авто",
        description:
          "Онлайн-платформа для поиска и бронирования автомобилей напрокат. Каталог, форма бронирования, календарь доступности и панель управления автопарком.",
      },
      {
        tagline: "Обучение трейдингу",
        description:
          "Интерактивная платформа для изучения трейдинга с нуля. Курсы, тесты и живой симулятор для практики на виртуальном капитале.",
      },
      {
        tagline: "Планирование запуска продукта",
        description:
          "ИИ-планировщик запуска для независимых основателей: опишите аудиторию, получите план продвижения по неделям (Product Hunt, Reddit, LinkedIn, рассылки) и отмечайте задачи на доске запуска.",
      },
      {
        tagline: "Закупки и контроль цен",
        description:
          "Система управления складом для сети ресторанов. Учёт товаров, заявки на закупку, поставщики и автоматическая проверка цен по всем точкам.",
      },
      {
        tagline: "Энергетический маркетплейс",
        description:
          "B2B-платформа торговли топливом для европейских терминалов от Роттердама до Триеста. Котировки в реальном времени, P2P-маркетплейс дизеля, бензина и авиатоплива, калькулятор доставки и оплата через Stripe.",
      },
      {
        tagline: "Заказ с телефона, кухня и выручка",
        description: "Гость заказывает и платит с телефона, кухня сразу видит заказ, а владелец видит выручку в течение дня. Попробуйте демо с названием своего ресторана.",
      },
      {
        tagline: "HR и онбординг персонала",
        description:
          "PWA-платформа для сотрудников ресторана. Геймифицированный онбординг с XP и сертификатами, чат с ИИ и ежедневные чек-листы смены.",
      },
      {
        tagline: "Магазин, обучение и клуб в Telegram",
        description: "Продавайте товары, ведите курс и платный клуб внутри Telegram и управляйте всем из одного кабинета. Демо с названием вашего бренда.",
      },
    ],
  },
  services: {
    title: "Что мы можем сделать для вашего бизнеса",
    subtitle: "Выберите проблему, которую узнаёте. Любую можно начать с малого и развивать дальше.",
    items: [
      {
        title: "Сайт, который приносит заявки",
        description:
          "Быстрый сайт, который удобно читать с телефона, показывает вашу работу и превращает посетителей в заявки: форма, запрос расчёта, онлайн-запись. Подходит мастерским, автосервисам, салонам, клиникам и магазинам.",
      },
      {
        title: "Онлайн-запись и заказы",
        description:
          "Клиент сам записывается, заказывает еду или бронирует авто без звонка. Автоматические подтверждения и напоминания и простой календарь для вас и сотрудников.",
      },
      {
        title: "Простая система вместо Excel",
        description:
          "Склад, клиенты, заказы, рейсы, счета: одно место вместо таблиц, мессенджеров и бумаги. Строим под то, как ваша команда уже работает, чтобы не приходилось неделями обучать людей.",
      },
      {
        title: "Подключаем то, чем вы уже пользуетесь",
        description:
          "Бухгалтерия, интернет-магазин, платежи, CRM, старые программы: соединяем их, чтобы данные вводились один раз и обновлялись сами, и автоматизируем рутину копирования.",
      },
      {
        title: "Боты и автоматизация",
        description:
          "Telegram-бот, который отвечает клиентам, принимает заказы или продаёт курсы, и автоматизации, которые сами шлют напоминания, отчёты и счета.",
      },
      {
        title: "Хостинг, исправления и поддержка",
        description:
          "Быстрые и надёжные серверы: мы размещаем систему, держим её онлайн круглосуточно, следим за обновлениями и безопасностью и быстро чиним, если что-то перестало работать. Один человек, который отвечает.",
      },
    ],
  },
  process: {
    title: "Как это работает",
    subtitle: "От первого сообщения до работающей системы простыми шагами.",
    steps: [
      {
        title: "Расскажите о задаче",
        description:
          "Напишите через форму ниже, на почту или в Telegram, что тормозит ваш бизнес. Вы получите личный ответ, а не шаблон.",
      },
      {
        title: "Оценка и договорённость",
        description:
          "До начала работы мы письменно фиксируем объём и цену. Это может быть договор или простая письменная договорённость, как вам удобнее.",
      },
      {
        title: "Разработка с еженедельными показами",
        description:
          "Каждую неделю вы видите рабочую версию и говорите, что поменять. Без долгого молчания и сюрпризов.",
      },
      {
        title: "Запуск и поддержка",
        description:
          "Запускаем, при необходимости обучаем ваших людей и остаёмся на связи для исправлений и следующих шагов.",
      },
    ],
  },
  about: {
    title: "С кем вы будете работать",
    paragraphs: [
      "Mirelli Studio помогает бизнесу по всему миру с программами, которые подходят под то, как вы реально работаете: сайт, который приносит заявки, онлайн-запись и заказы, простая система вместо Excel и поддержка, чтобы всё продолжало работать.",
      "Вы общаетесь с человеком, а не с тикет-системой: описываете задачу, мы письменно договариваемся об объёме и цене, и каждую неделю вы видите рабочую версию. Работаем по договору или по простой письменной договорённости, как вам удобнее.",
    ],
    facts: [
      { value: "100+", label: "клиентов за время работы" },
      { value: "100%", label: "клиентов возвращались с новой идеей" },
      { value: "Каждую неделю", label: "вы видите рабочую версию" },
    ],
  },
  contact: {
    title: "Есть проект на примете?",
    description:
      "Расскажите, что вы хотите создать, подключить или заменить. В течение 24 часов придёт личный ответ с конкретными следующими шагами.",
    email: "Почта",
  },
  footer: {
    privacy: "Конфиденциальность и реквизиты",
    rights: "Все права защищены.",
    built: "Создано на Next.js",
  },
  eggs: {
    away: "Эй. Вернись.",
    konami: "Нашёл. Скидка: нет. Уважение: безграничное.",
    sudo: "mirelli отсутствует в файле sudoers. Об этом инциденте будет сообщено.",
    four04: "Сам напросился.",
    console: "Раз вы открыли консоль, давайте поговорим. Попробуйте код Konami. Или наберите 404.",
  },
  case: {
    back: "Все работы",
    what: "Что делает",
    who: "Для кого",
    builtWith: "Технологии",
    tryDemo: "Открыть живое демо",
    other: "Другие работы",
    sample: "Демо работает на примерных данных.",
  },
  privacy: {
    metaTitle: "Конфиденциальность | Mirelli Studio",
    metaDescription: "Что сайт и демо делают с вашими данными: без cookie, без сторонних сервисов, собственная статистика без адресов и имён.",
    title: "Конфиденциальность",
    back: "На главную",
    updated: "Обновлено: декабрь 2026",
    legalTitle: "Исполнитель",
    legalPrefix: "Услуги оказывает:",
    sections: [
      {
        title: "Коротко",
        body: [
          "Сайт и демо не ставят cookie и ничего не загружают со сторонних серверов. Мы ведём собственную статистику посещений, в которой нет имён и IP-адресов. Если вы оставите контакт, он попадёт в наш список заявок.",
        ],
      },
      {
        title: "Что делает сайт",
        body: [
          "Страницы отдаются как файлы, журналы с адресами посетителей сервер не ведёт. Демо работают в вашем браузере на придуманных данных. То, что вы в них вводите, никуда не уходит, пока вы сами не отправите заявку: тогда вместе с ней приходят название бизнеса и ваш выбор в демо.",
        ],
      },
      {
        title: "Статистика посещений",
        body: [
          "Чтобы понимать, что людям полезно, наш сервер записывает: какую страницу или демо открыли, сколько времени на ней провели, какие кнопки нажали, с какого сайта пришли, язык, часовой пояс и тип устройства.",
          "IP-адрес мы не записываем. Из него, данных браузера и случайного числа, которое меняется каждый день, получается номер посетителя, действующий один день. Записи удаляются через год. Основание: наш законный интерес делать сайт лучше. Если в браузере включён запрет отслеживания (Do Not Track или Global Privacy Control), статистика не ведётся.",
        ],
      },
      {
        title: "Если вы свяжетесь",
        body: [
          "Если вы оставите заявку в форме или в боте, напишете в WhatsApp, Telegram или на почту, Mirelli Studio получит ваш контакт, сообщение и то, что вы решите рассказать. Заявки из формы и бота хранятся на нашем сервере, а уведомление приходит в Telegram студии (через Bot API Telegram).",
          "С заявкой из формы мы видим, какие страницы и демо вы открывали в этот день, чтобы ответить по делу. Данные нужны, чтобы ответить и вести обсуждаемый проект, и хранятся столько, сколько для этого нужно или сколько требует закон для договоров и счетов. Мы не продаём их и не передаём другим компаниям. По вашей просьбе удалим заявку вместе с историей посещений.",
        ],
      },
      {
        title: "Кто отвечает",
        body: [
          "Mirelli Studio, Динмухаммед Алтынбек, ИП ADM, БИН/ИИН 040721551748, Казахстан. Контакт: info@mirelli.eu.", "Договоры с международными клиентами: MoraAgency OÜ, Эстония.",
        ],
      },
      {
        title: "Ваши права",
        body: [
          "Вы можете попросить показать, исправить или удалить данные о вас и пожаловаться в орган по защите данных вашей страны. Напишите на почту, указанную выше.",
        ],
      },
    ],
  },
};

export const translations: Record<Lang, Translations> = { en, ru, kk, de, fr, sk, cs };
