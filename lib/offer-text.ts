import type { Lang } from "./i18n";
import pricing from "./pricing.json";

// Short answers a first-time visitor looks for: is it for me, how much, what is the small first step, how do I pay.
// Used on the industry pages, the price page and the home page. {price} is filled from lib/pricing.json.
export type OfferText = {
  pick: string; other: string;
  priceH: string; month: string; low: string; high: string; highSchool: string; fixed: string;
  refund: string; ownQ: string; ownA: string;
  smallT: string; smallD: string; pay: string;
  result: string; demoEn: string; legal: string;
};

export const offerText: Record<Lang, OfferText> = {
  ru: {
    pick: "Чем вы занимаетесь?", other: "Другое",
    priceH: "Сколько это стоит", month: "{price} в месяц: сервер, поддержка и обновления.",
    low: "Ближе к нижней границе: простой вариант на нашей готовой основе.", high: "Ближе к верхней: несколько филиалов, связь с вашими программами, свои правила.", highSchool: "Ближе к верхней: много курсов, роли для кураторов, связь с вашими программами.",
    fixed: "Точную сумму вы получаете письменно до начала работы. Она стоит в договоре.",
    smallT: "Начните с малого", smallD: "За 1-2 недели соберём пробную версию уже с вашим названием, ценами и порядком работы. Вы проверите её на телефоне, покажете команде и решите, продолжать ли. Цена {price} и зависит от числа экранов. Эта сумма засчитывается в проект. Оплата 50/50: половина до начала, половина, когда версия готова.",
    pay: "Сам проект оплачивается в два этапа: 50% до начала работы и 50% после сдачи. Всё по договору.",
    refund: "Если мы опоздаем больше чем на 3 дня от срока в договоре, вернём деньги.",
    ownQ: "Чьи будут код, база и бот?", ownA: "База данных и бот ваши. Код остаётся нашим, вы пользуетесь им по лицензии. Копию базы отдадим по запросу в любой момент.",
    result: "Результат проекта", demoEn: "на английском", legal: "ИП ADM, Казахстан. Реквизиты",
  },
  kk: {
    pick: "Немен айналысасыз?", other: "Басқа",
    priceH: "Бұл қанша тұрады", month: "Айына {price}: сервер, қолдау және жаңартулар.",
    low: "Төменгі бағаға жақын: дайын негізіміздегі қарапайым нұсқа.", high: "Жоғарғы бағаға жақын: бірнеше филиал, бағдарламаларыңызбен байланыс, өз ережелеріңіз.", highSchool: "Жоғарғы бағаға жақын: көп курс, кураторларға арналған рөлдер, бағдарламаларыңызбен байланыс.",
    fixed: "Нақты соманы жұмыс басталғанға дейін жазбаша аласыз. Ол келісімшартта тұрады.",
    smallT: "Кішіден бастаңыз", smallD: "1-2 аптада өз атауыңыз, бағаларыңыз және жұмыс тәртібіңіз бар сынақ нұсқасын жасаймыз. Оны телефоннан тексеріп, командаңызға көрсетіп, жалғастыру-жалғастырмауды шешесіз. Бағасы {price}, экран санына байланысты. Бұл сома жобаның құнына кіреді. Төлем 50/50: жартысы басталғанға дейін, жартысы нұсқа дайын болғанда.",
    pay: "Жобаның өзі екі бөлікпен төленеді: 50% жұмыс басталғанға дейін және 50% тапсырылғаннан кейін. Барлығы келісімшарт бойынша.",
    refund: "Келісімшарттағы мерзімнен 3 күннен артық кешіксек, ақшаны қайтарамыз.",
    ownQ: "Код, дерекқор және бот кімдікі болады?", ownA: "Дерекқор мен бот сіздікі. Код бізде қалады, сіз оны лицензия бойынша пайдаланасыз. Дерекқордың көшірмесін сұрасаңыз, кез келген уақытта береміз.",
    result: "Жоба нәтижесі", demoEn: "ағылшынша", legal: "ADM ЖК, Қазақстан. Деректемелер",
  },
  en: {
    pick: "What do you do?", other: "Something else",
    priceH: "What it costs", month: "{price} a month: server, support and updates.",
    low: "Closer to the lower figure: a simple version on our ready base.", high: "Closer to the upper one: several locations, links to your software, your own rules.", highSchool: "Closer to the upper one: many courses, roles for tutors, links to your software.",
    fixed: "You get the exact sum in writing before work starts. It goes into the contract.",
    smallT: "Start small", smallD: "In 1-2 weeks we build a trial version with your name, your prices and the way you work. You test it on your phone, show it to your team and decide whether to go on. It costs {price}, depending on the number of screens. The sum counts towards the project. It is paid 50/50: half before we start, half when the version is ready.",
    pay: "The project itself is paid in two parts: 50% before work starts and 50% on delivery. All under a contract.",
    refund: "If we are more than 3 days late against the date in the contract, we refund your money.",
    ownQ: "Who owns the code, the database and the bot?", ownA: "The database and the bot are yours. The code stays ours, and you use it under a licence. You can ask for a copy of the database at any time.",
    result: "Result of the project", demoEn: "in English", legal: "Company details",
  },
  de: {
    pick: "Was machen Sie?", other: "Etwas anderes",
    priceH: "Was es kostet", month: "{price} im Monat: Server, Support und Updates.",
    low: "Näher am unteren Wert: eine einfache Lösung auf unserer fertigen Basis.", high: "Näher am oberen Wert: mehrere Standorte, Anbindung an Ihre Programme, eigene Regeln.", highSchool: "Näher am oberen Wert: viele Kurse, Rollen für Betreuer, Anbindung an Ihre Programme.",
    fixed: "Den genauen Preis erhalten Sie schriftlich vor Arbeitsbeginn. Er steht als Festpreis im Vertrag.",
    smallT: "Klein anfangen", smallD: "In 1-2 Wochen bauen wir eine Testversion mit Ihrem Namen, Ihren Preisen und Ihren Abläufen. Sie probieren sie aus, zeigen sie Ihrem Team und entscheiden, ob es weitergeht. Sie kostet {price}, je nach Zahl der Ansichten. Der Betrag wird auf das Projekt angerechnet. Gezahlt wird 50/50: die Hälfte vor Beginn, die Hälfte, wenn die Version fertig ist.",
    pay: "Das Projekt selbst zahlen Sie in zwei Teilen: 50% vor Beginn und 50% nach der Übergabe. Alles laut Vertrag.",
    refund: "Liefern wir mehr als 3 Tage nach dem Termin im Vertrag, erhalten Sie Ihr Geld zurück.",
    ownQ: "Wem gehören Code, Datenbank und Bot?", ownA: "Datenbank und Bot gehören Ihnen. Der Code bleibt unser Eigentum, Sie nutzen ihn mit einer Lizenz. Eine Kopie der Datenbank erhalten Sie jederzeit auf Anfrage.",
    result: "Ergebnis des Projekts", demoEn: "auf Englisch", legal: "Angaben zum Anbieter",
  },
  fr: {
    pick: "Quelle est votre activité ?", other: "Autre chose",
    priceH: "Combien ça coûte", month: "{price} par mois : serveur, assistance et mises à jour.",
    low: "Plus près du bas : une version simple sur notre base prête.", high: "Plus près du haut : plusieurs sites, liaison avec vos logiciels, vos propres règles.", highSchool: "Plus près du haut : beaucoup de cours, des rôles pour les tuteurs, liaison avec vos logiciels.",
    fixed: "Vous recevez le montant exact par écrit avant le début. Il figure dans le contrat.",
    smallT: "Commencez petit", smallD: "En 1-2 semaines, nous construisons une version d'essai avec votre nom, vos prix et votre façon de travailler. Vous la testez, la montrez à votre équipe et décidez de continuer ou non. Elle coûte {price}, selon le nombre d'écrans. Cette somme est déduite du projet. Paiement 50/50 : la moitié avant le début, l'autre quand la version est prête.",
    pay: "Le projet lui-même se paie en deux fois : 50 % avant le début et 50 % à la livraison. Le tout par contrat.",
    refund: "Si nous avons plus de 3 jours de retard sur la date du contrat, nous vous remboursons.",
    ownQ: "À qui appartiennent le code, la base et le bot ?", ownA: "La base de données et le bot sont à vous. Le code reste le nôtre, vous l'utilisez sous licence. Une copie de la base vous est remise sur demande, à tout moment.",
    result: "Résultat du projet", demoEn: "en anglais", legal: "Informations légales",
  },
  sk: {
    pick: "Čomu sa venujete?", other: "Niečo iné",
    priceH: "Koľko to stojí", month: "{price} mesačne: server, podpora a aktualizácie.",
    low: "Bližšie k spodnej hranici: jednoduchá verzia na našom hotovom základe.", high: "Bližšie k hornej: viac prevádzok, prepojenie s vašimi programami, vlastné pravidlá.", highSchool: "Bližšie k hornej: veľa kurzov, roly pre lektorov, prepojenie s vašimi programami.",
    fixed: "Presnú sumu dostanete písomne pred začiatkom práce. Je uvedená v zmluve.",
    smallT: "Začnite v malom", smallD: "Za 1-2 týždne pripravíme skúšobnú verziu s vaším názvom, cenami a spôsobom práce. Vyskúšate si ju v telefóne, ukážete tímu a rozhodnete sa, či pokračovať. Stojí {price} podľa počtu obrazoviek. Suma sa započíta do projektu. Platba 50/50: polovica pred začiatkom, polovica, keď je verzia hotová.",
    pay: "Samotný projekt sa platí na dvakrát: 50 % pred začiatkom a 50 % po odovzdaní. Všetko podľa zmluvy.",
    refund: "Ak sa oneskoríme o viac ako 3 dni oproti termínu v zmluve, vrátime vám peniaze.",
    ownQ: "Komu patrí kód, databáza a bot?", ownA: "Databáza a bot sú vaše. Kód zostáva náš, používate ho na základe licencie. Kópiu databázy dostanete na požiadanie kedykoľvek.",
    result: "Výsledok projektu", demoEn: "v angličtine", legal: "Údaje o firme",
  },
  cs: {
    pick: "Čemu se věnujete?", other: "Něco jiného",
    priceH: "Kolik to stojí", month: "{price} měsíčně: server, podpora a aktualizace.",
    low: "Blíž ke spodní hranici: jednoduchá verze na našem hotovém základu.", high: "Blíž k horní: více provozoven, propojení s vašimi programy, vlastní pravidla.", highSchool: "Blíž k horní: hodně kurzů, role pro lektory, propojení s vašimi programy.",
    fixed: "Přesnou částku dostanete písemně před začátkem práce. Je uvedená ve smlouvě.",
    smallT: "Začněte v malém", smallD: "Za 1-2 týdny připravíme zkušební verzi s vaším názvem, cenami a způsobem práce. Vyzkoušíte si ji v telefonu, ukážete týmu a rozhodnete se, jestli pokračovat. Stojí {price} podle počtu obrazovek. Částka se započítá do projektu. Platba 50/50: polovina před začátkem, polovina, když je verze hotová.",
    pay: "Samotný projekt se platí na dvakrát: 50 % před začátkem a 50 % po předání. Vše podle smlouvy.",
    refund: "Pokud se opozdíme o více než 3 dny oproti termínu ve smlouvě, vrátíme vám peníze.",
    ownQ: "Komu patří kód, databáze a bot?", ownA: "Databáze a bot jsou vaše. Kód zůstává náš, používáte ho na základě licence. Kopii databáze dostanete na požádání kdykoli.",
    result: "Výsledek projektu", demoEn: "v angličtině", legal: "Údaje o firmě",
  },
};

const SYMBOL: Record<string, string> = { KZT: "₸", RUB: "₽", EUR: "€", USD: "$" };
// Deterministic formatting (no Intl): the server and the browser must print exactly the same text.
export const moneyIn = (lang: Lang, cur: string) => (n: number) => {
  const s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" && cur !== "KZT" && cur !== "RUB" ? "," : lang === "de" ? "." : "\u00a0");
  return lang === "en" && (cur === "EUR" || cur === "USD") ? `${SYMBOL[cur]}${s}` : `${s}\u00a0${SYMBOL[cur]}`;
};
export const homeCur = (lang: Lang) => (lang === "ru" || lang === "kk" ? "KZT" : "EUR");
// "500 000 - 1 500 000 ₸" for one line of lib/pricing.json.
export const priceRange = (lang: Lang, id: string, cur = homeCur(lang)) => {
  const [a, b] = (pricing.items.find((x) => x.id === id)!.prices as Record<string, number[]>)[cur], m = moneyIn(lang, cur);
  if (lang === "de") return `${m(a).replace(/\u00a0[^\d]$/, "")} bis ${m(b)}`;
  return lang === "en" && cur !== "KZT" && cur !== "RUB" ? `${m(a)} - ${m(b)}` : `${m(a).replace(/\u00a0[^\d]$/, "")} - ${m(b)}`;
};
export const smallStep = (lang: Lang, cur?: string) => offerText[lang].smallD.replace("{price}", priceRange(lang, "start", cur));
