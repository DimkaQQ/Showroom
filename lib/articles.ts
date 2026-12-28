import type { Lang } from "./i18n";
import { priceRange } from "./offer-text";
import { pricingText } from "./pricing-text";
import pricing from "./pricing.json";

// Articles: /blog/ and /blog/<slug>/. An article exists only in the languages written here.
// {bot} is a price range from lib/pricing.json, {t:bot} is the time for it. No invented results: numbers come from lib/results.ts.
type Section = { h: string; p?: string[]; list?: string[]; after?: string };
export type ArticleText = { title: string; description: string; h1: string; lead: string; sections: Section[] };
type Article = { date: string; service: string; need: string; demo: string; text: Partial<Record<Lang, ArticleText>> };

export const blogUi: Partial<Record<Lang, { name: string; title: string; description: string; lead: string; more: string; about: string }>> = {
  en: { name: "Articles", title: "Articles on software for business | Mirelli Studio", description: "Plain answers on Telegram bots, CRM, online booking and websites for business: prices, timing, what to check in a contract and what works.", lead: "Prices, timing and practical advice about software for your business.", more: "More articles", about: "About the service" },
  ru: { name: "Статьи", title: "Статьи о программах для бизнеса | Mirelli Studio", description: "Простые ответы про Telegram-боты, CRM, онлайн-запись и сайты для бизнеса: цены, сроки, что проверить в договоре и что действительно помогает.", lead: "Цены, сроки и практические советы о программах для вашего бизнеса.", more: "Другие статьи", about: "Об услуге" },
  kk: { name: "Мақалалар", title: "Бизнеске арналған бағдарламалар туралы | Mirelli Studio", description: "Telegram-бот, CRM, онлайн жазылу және сайт туралы қарапайым жауаптар: бағасы, мерзімі, келісімшартта нені тексеру керек және не көмектеседі.", lead: "Бизнесіңізге керек бағдарламалардың бағасы, мерзімі және пайдалы кеңестер.", more: "Басқа мақалалар", about: "Қызмет туралы" },
};

export const articles: Record<string, Article> = {
  "client-no-shows": {
    date: "2026-12-28", service: "online-booking", need: "booking", demo: "garage",
    text: {
      ru: {
        title: "Как снизить неявки клиентов: 5 рабочих способов",
        description: "Напоминания, ответ одним нажатием, лист ожидания, предоплата и запись в любое время. Как автосервис сократил неявки на 40% и с чего начать вам.",
        h1: "Как снизить неявки клиентов",
        lead: "Автосервис перенёс запись онлайн: неявок стало на 40% меньше, записей на 30% больше. Разбираем, что помогает.",
        sections: [
          { h: "Сначала посчитайте, сколько вы теряете", p: ["Возьмите среднюю выручку за один визит и умножьте на число неявок за неделю.", "Например, 5 неявок по 15 000 ₸ это 75 000 ₸ в неделю, или около 300 000 ₸ в месяц. Подставьте свои цифры: так сразу видно, стоит ли этим заниматься."] },
          { h: "Напоминайте дважды", p: ["Первое напоминание отправляйте за день, второе за пару часов. Первое оставляет время перенести визит, второе помогает не забыть.", "Делать это вручную сложно: в загруженный день администратору не до сообщений. Поэтому напоминания лучше поручить системе."] },
          { h: "Дайте ответить одним нажатием", p: ["В напоминании нужны три кнопки: приду, перенести, отменить. Если для отмены надо звонить, человек часто просто не приходит.", "Отмена за день лучше неявки: у вас остаётся время отдать это окно другому."] },
          { h: "Ведите лист ожидания", p: ["Всегда есть клиенты, которым не досталось удобного времени. Когда кто-то отменяет визит, предложите его окно следующему в списке. Система делает это сама и сразу."] },
          { h: "Берите предоплату там, где это важно", p: ["Для долгих и дорогих услуг попросите небольшую часть вперёд. Для быстрых и недорогих предоплата может отпугнуть, там хватит напоминаний."] },
          { h: "Откройте запись в любое время", p: ["Когда запись идёт только по телефону, вечером клиент не может ни записаться, ни перенести визит. Онлайн он делает это сам, а вы утром видите готовое расписание."] },
          { h: "С чего начать на этой неделе", list: ["Неделю отмечайте каждую неявку и её причину.", "Начните отправлять два напоминания, хотя бы вручную.", "Заведите список тех, кто готов прийти раньше.", "Через месяц сравните цифры и решите, что автоматизировать."] },
          { h: "Если делать это системой", p: ["Мы собрали всё перечисленное в одном решении. Клиент записывается с телефона, напоминания уходят сами, лист ожидания заполняет отменённое время, а вы видите день и ожидаемую выручку на одном экране.", "Разработка под ваш бизнес стоит {booking} и занимает {t:booking}. Начать можно с пробной версии за {start}, эта сумма засчитывается в проект."] },
        ],
      },
      kk: {
        title: "Клиенттің келмей қалуын қалай азайтуға болады: 5 тәсіл",
        description: "Еске салу, бір басумен жауап беру, күту тізімі, алдын ала төлем және тәулік бойы жазылу. Автосервис келмей қалуды 40%-ға қалай азайтты.",
        h1: "Клиенттің келмей қалуын қалай азайтуға болады",
        lead: "Автосервис онлайн жазылуға көшті: келмей қалу 40%-ға азайды, жазылу 30%-ға көбейді. Не көмектесетінін айтамыз.",
        sections: [
          { h: "Алдымен қанша жоғалтатыныңызды есептеңіз", p: ["Бір келуден түсетін орташа ақшаны аптасына келмей қалған адам санына көбейтіңіз.", "Мысалы, 15 000 ₸-ден 5 адам келмесе, аптасына 75 000 ₸, айына шамамен 300 000 ₸ болады. Өз сандарыңызды қойып көріңіз: айналысуға тұра ма, бірден көрінеді."] },
          { h: "Екі рет еске салыңыз", p: ["Біріншісін бір күн бұрын, екіншісін екі-үш сағат бұрын жіберіңіз. Бірінші хабар уақытты ауыстыруға мүмкіндік береді, екіншісі ұмыттырмайды.", "Мұны қолмен істеу қиын: адам көп күні әкімшінің хабарлама жазуға уақыты болмайды. Сондықтан еске салуды жүйеге тапсырған дұрыс."] },
          { h: "Бір басумен жауап беруге мүмкіндік беріңіз", p: ["Хабарламада үш батырма болсын: келемін, ауыстырамын, бас тартамын. Бас тарту үшін қоңырау шалу керек болса, адам көбіне үндемей келмей қалады.", "Бір күн бұрын бас тартқаны келмей қалғанынан жақсы: ол уақытты басқа адамға беріп үлгересіз."] },
          { h: "Күту тізімін жүргізіңіз", p: ["Ыңғайлы уақыт тимей қалған клиент әрқашан болады. Біреу бас тартса, оның уақытын тізімдегі келесі адамға ұсыныңыз. Жүйе мұны өзі, бірден істейді."] },
          { h: "Маңызды жерде алдын ала төлем алыңыз", p: ["Ұзақ әрі қымбат қызметке ақының аз бөлігін алдын ала сұраңыз. Тез әрі арзан қызметте алдын ала төлем клиентті қашыруы мүмкін, ол жерде еске салу жеткілікті."] },
          { h: "Кез келген уақытта жазылуға мүмкіндік беріңіз", p: ["Тек телефонмен жазсаңыз, клиент кешке жазыла да, уақытын ауыстыра да алмайды. Онлайн болса, бәрін өзі істейді, ал сіз таңертең дайын кестені көресіз."] },
          { h: "Осы аптада неден бастау керек", list: ["Бір апта бойы әр келмей қалуды және оның себебін белгілеңіз.", "Екі рет еске салуды бастаңыз, қолмен болса да.", "Ертерек келуге дайын адамдардың тізімін жасаңыз.", "Бір айдан кейін сандарды салыстырып, нені автоматтандыру керегін шешіңіз."] },
          { h: "Мұны жүйеге тапсырсаңыз", p: ["Осының бәрін бір шешімге жинадық. Клиент телефоннан жазылады, еске салу өзі жіберіледі, босаған уақытты күту тізімі толтырады, ал сіз күнді және күтілетін түсімді бір экраннан көресіз.", "Бизнесіңізге бейімдеп жасау {booking} тұрады, мерзімі {t:booking}. {start} тұратын сынақ нұсқасынан бастауға болады, бұл сома жоба құнына кіреді."] },
        ],
      },
      en: {
        title: "How to Reduce Client No-Shows: 5 Methods That Work",
        description: "Reminders, a one-tap reply, a waiting list, deposits and booking at any hour. How a car service cut no-shows by 40% and where you can start.",
        h1: "How to reduce client no-shows",
        lead: "A car service moved its bookings online: 40% fewer no-shows and 30% more bookings. Here is what helps.",
        sections: [
          { h: "First, work out what you lose", p: ["Take the average revenue from one visit and multiply it by the number of no-shows in a week.", "For example, 5 no-shows at €40 each is €200 a week, or about €800 a month. Put in your own figures and you will see at once whether this is worth your time."] },
          { h: "Remind clients twice", p: ["Send the first reminder a day before and the second a couple of hours before. The first leaves time to move the visit, the second helps people remember.", "This is hard to do by hand, because on a busy day reception has no time for messages. It is better to leave reminders to a system."] },
          { h: "Let them answer with one tap", p: ["A reminder needs three buttons: I will come, move it, cancel. If cancelling means a phone call, people often just do not turn up.", "A cancellation the day before is better than a no-show, because you still have time to give the slot to someone else."] },
          { h: "Keep a waiting list", p: ["There are always clients who could not get a convenient time. When someone cancels, offer the slot to the next person on the list. A system does this by itself, straight away."] },
          { h: "Take a deposit where it matters", p: ["For long and expensive services, ask for a small part in advance. For quick and cheap ones a deposit can put people off, and reminders are enough."] },
          { h: "Open booking at any hour", p: ["If you book only by phone, a client can neither book nor move a visit in the evening. Online they do it themselves, and in the morning you see a finished schedule."] },
          { h: "Where to start this week", list: ["For a week, write down every no-show and the reason for it.", "Start sending two reminders, even by hand.", "Make a list of people who are ready to come earlier.", "After a month, compare the figures and decide what to automate."] },
          { h: "If a system does it", p: ["We put all of this into one product. Clients book from a phone, reminders go out on their own, the waiting list fills cancelled slots, and you see the day and the expected revenue on one screen.", "Building it for your business costs {booking} and takes {t:booking}. You can start with a trial version for {start}, and that amount counts towards the project."] },
        ],
      },
    },
  },

  "telegram-bot-cost": {
    date: "2026-12-28", service: "telegram-bots", need: "bot", demo: "botfactory",
    text: {
      ru: {
        title: "Сколько стоит Telegram-бот для бизнеса: цены и сроки",
        description: "Сколько стоит Telegram-бот, что входит в цену и от чего она растёт, сколько платить за поддержку и что проверить в договоре. С нашими ценами.",
        h1: "Сколько стоит Telegram-бот для бизнеса",
        lead: "У нас разработка стоит {bot} и занимает {t:bot}. Рассказываем, из чего складывается эта сумма.",
        sections: [
          { h: "Почему цены так отличаются", p: ["В объявлениях за бота просят и 5 000 ₸, и 500 000 ₸. Обычно это разные вещи под одним словом.", "Простой бот отвечает на вопросы по кнопкам. Бот посложнее принимает оплату, ведёт расписание, открывает уроки и показывает владельцу продажи. Поэтому сначала решите, какую работу он должен снять с людей, и только потом сравнивайте цены."] },
          { h: "Что входит в цену", list: ["Сценарий: что бот спрашивает, что отвечает и куда ведёт клиента.", "Кабинет владельца: заявки, продажи, рассылки и ответы клиентам.", "Сообщения вам о новых заявках и оплатах.", "Запуск и проверка вместе с вами."], after: "Точную сумму вы получаете письменно до начала работы, она стоит в договоре." },
          { h: "От чего цена растёт", list: ["Оплата внутри Telegram.", "Курсы с уроками, тестами и сертификатом.", "Каталог или календарь, который открывается прямо в Telegram.", "Связь с вашими программами: CRM, склад, касса.", "Несколько языков."] },
          { h: "Сколько стоит поддержка", p: ["{support} в месяц: сервер, поддержка и обновления.", "Отдельно оплачиваются сторонние сервисы, если они вам нужны: комиссия платёжной системы, SMS, сообщения WhatsApp. Их цену назначают сами сервисы."] },
          { h: "Как потратить меньше", p: ["Начните с одной задачи, которая отнимает больше всего времени. Например, с записи или с ответов на одинаковые вопросы. Остальное добавите, когда увидите пользу.", "Для этого у нас есть пробная версия с вашим названием и ценами: {start}, готова за {t:start}. Эта сумма засчитывается в проект."] },
          { h: "Что проверить в договоре", list: ["Точная сумма и срок, а не «примерно».", "Что будет, если разработчик опоздает. Мы возвращаем деньги при опоздании больше чем на 3 дня.", "Чьи бот и база клиентов. У нас они ваши, а код вы используете по лицензии.", "Что будет, если отказаться от поддержки. У нас бот останавливается или переезжает на ваш сервер за отдельную плату."] },
        ],
      },
      kk: {
        title: "Бизнеске арналған Telegram-бот қанша тұрады: баға мен мерзім",
        description: "Telegram-бот қанша тұрады, бағаға не кіреді, неден қымбаттайды, қолдауға қанша төленеді және келісімшартта нені тексеру керек. Өз бағаларымызбен.",
        h1: "Бизнеске арналған Telegram-бот қанша тұрады",
        lead: "Бізде бот жасау {bot} тұрады, мерзімі {t:bot}. Бұл сома неден құралатынын түсіндіреміз.",
        sections: [
          { h: "Баға неге әртүрлі", p: ["Хабарландыруларда ботқа 5 000 ₸ те, 500 000 ₸ те сұрайды. Көбіне бұл бір сөзбен аталған екі бөлек нәрсе.", "Қарапайым бот батырма арқылы сұраққа жауап береді. Күрделісі төлем қабылдайды, кесте жүргізеді, сабақ ашады және иесіне сатылымды көрсетеді. Сондықтан алдымен бот қай жұмысты атқаруы керегін шешіп алыңыз, бағаны содан кейін салыстырыңыз."] },
          { h: "Бағаға не кіреді", list: ["Сценарий: бот не сұрайды, не жауап береді және клиентті қайда бағыттайды.", "Иесінің кабинеті: өтінім, сатылым, хабарлама тарату және клиентке жауап.", "Жаңа өтінім мен төлем туралы сізге келетін хабар.", "Сізбен бірге іске қосу және тексеру."], after: "Нақты соманы жұмыс басталғанға дейін жазбаша аласыз, ол келісімшартта тұрады." },
          { h: "Баға неден өседі", list: ["Telegram ішіндегі төлем.", "Сабағы, тесті және сертификаты бар курс.", "Telegram ішінде ашылатын каталог немесе күнтізбе.", "Бағдарламаларыңызбен байланыс: CRM, қойма, касса.", "Бірнеше тіл."] },
          { h: "Қолдау қанша тұрады", p: ["Айына {support}: сервер, қолдау және жаңартулар.", "Бөгде қызмет керек болса, ол бөлек төленеді: төлем жүйесінің комиссиясы, SMS, WhatsApp хабарламалары. Бағасын сол қызметтердің өзі белгілейді."] },
          { h: "Қалай үнемдеуге болады", p: ["Уақытты ең көп алатын бір жұмыстан бастаңыз. Мысалы, жазылудан немесе бірдей сұрақтарға жауап беруден. Қалғанын пайдасын көрген соң қосасыз.", "Ол үшін өз атауыңыз бен бағаңыз қойылған сынақ нұсқасы бар: {start}, {t:start} ішінде дайын болады. Бұл сома жоба құнына кіреді."] },
          { h: "Келісімшартта нені тексеру керек", list: ["«Шамамен» емес, нақты сома мен мерзім.", "Әзірлеуші кешіксе не болады. Біз 3 күннен артық кешіксек, ақшаны қайтарамыз.", "Бот пен клиенттер базасы кімдікі. Бізде олар сіздікі, ал кодты лицензиямен пайдаланасыз.", "Қолдаудан бас тартсаңыз не болады. Бізде бот тоқтайды немесе бөлек ақыға серверіңізге көшіріледі."] },
        ],
      },
      en: {
        title: "How Much Does a Telegram Bot for Business Cost?",
        description: "What a Telegram bot costs, what the price includes, what makes it higher, how much support is and what to check in the contract. With our prices.",
        h1: "How much does a Telegram bot for business cost",
        lead: "Ours cost {bot} and take {t:bot} to build. Here is what makes up that amount.",
        sections: [
          { h: "Why prices differ so much", p: ["One word covers very different things. A simple bot answers questions with buttons. A larger one takes payments, keeps a schedule, opens lessons and shows the owner the sales.", "So decide first which work the bot should take off your team, and only then compare prices."] },
          { h: "What the price includes", list: ["The script: what the bot asks, what it answers and where it leads the client.", "The owner's workspace: enquiries, sales, broadcasts and replies to clients.", "Messages to you about new enquiries and payments.", "Launch and testing together with you."], after: "You get the exact amount in writing before work starts, and it is fixed in the contract." },
          { h: "What makes it higher", list: ["Payments inside Telegram.", "Courses with lessons, tests and a certificate.", "A catalogue or a calendar that opens right in Telegram.", "Links to your software: CRM, stock, till.", "Several languages."] },
          { h: "What support costs", p: ["{support} a month: server, support and updates.", "Outside services are paid separately if you need them: the payment provider's fee, SMS, WhatsApp messages. Those services set their own prices."] },
          { h: "How to spend less", p: ["Start with the one task that takes the most time, such as bookings or the same questions every day. Add the rest once you see that it helps.", "For this we offer a trial version with your name and prices: {start}, ready in {t:start}. That amount counts towards the project."] },
          { h: "What to check in the contract", list: ["An exact amount and date, with no \"approximately\".", "What happens if the developer is late. We return your money if we are more than 3 days late.", "Who owns the bot and the client database. With us they are yours, and you use the code under a licence.", "What happens if you stop support. With us the bot stops or moves to your own server for a separate fee."] },
        ],
      },
    },
  },
};

export const articleSlugs = Object.keys(articles);
export const articleLangs = (slug?: string) => (Object.keys(slug ? articles[slug].text : blogUi) as Lang[]);

export const fillText = (lang: Lang, s: string) =>
  s.replace(/\{t:(\w+)\}/g, (_, id) => pricingText[lang].times[pricing.items.find((i) => i.id === id)!.time])
    .replace(/\{(\w+)\}/g, (_, id) => priceRange(lang, id))
    // an amount never breaks inside a number, a range only after its hyphen
    .replace(/(\d) (?=\d{3}|₸)/g, "$1\u00a0").replace(/(\d) - (?=[\d€])/g, "$1\u00a0- ");
