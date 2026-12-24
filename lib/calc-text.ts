import type { Lang } from "./i18n";

// Copy for the "what do you do by hand" calculator. Task ids and sector presets live in components/calculator.tsx.
// The German, French, Slovak, Czech and Kazakh strings should get a quick read by a native speaker before launch.
export type CalcText = {
  title: string; sub: string;
  sectorQ: string; sectors: string[];
  tasksQ: string; tasks: string[];
  perWeek: string; hourly: string; lossLabel: string; lossHint: string; hourHint: string;
  outHours: string; outCost: string; outFreed: string; outHoursFree: string;
  compare: string; payback: string; months: string;
  disclaimer: string; empty: string;
};

export const calcText: Record<Lang, CalcText> = {
  en: {
    title: "How much does routine cost you?", sub: "Tick what you do by hand today. Everything is calculated from your own numbers.",
    sectorQ: "Your business", sectors: ["Restaurant or cafe", "Clinic or services", "Logistics", "Shop or trade", "Online school", "Other"],
    tasksQ: "What is done by hand?",
    tasks: ["Taking bookings and orders by phone and messengers", "Retyping data from one place to another", "Counting stock and purchases in Excel", "Checking payments, invoices and documents", "Reminding customers and chasing no-shows", "Calling and coordinating staff or drivers", "Building reports", "Answering the same customer questions", "Opening access to lessons and tracking who has paid"],
    perWeek: "hours a week", hourly: "Cost of one working hour", lossLabel: "Money lost each month on mistakes, missed bookings or stock losses", lossHint: "Optional. Leave 0 if you do not know.", hourHint: "An hour every working day is 5 hours a week.",
    outHours: "Routine, hours a month", outCost: "It costs you a month", outFreed: "If a system takes over half of it, you save a month", outHoursFree: "Hours back a month",
    compare: "For comparison:", payback: "At this saving it would pay back in about", months: "months",
    disclaimer: "Your own numbers and your own assumption, not a promise. Real results depend on the business.", empty: "Pick your business to see the calculation.",
  },
  ru: {
    title: "Сколько вам стоит рутина?", sub: "Отметьте, что у вас делается вручную. Всё считается по вашим цифрам.",
    sectorQ: "Ваш бизнес", sectors: ["Ресторан или кафе", "Клиника или сервис", "Логистика", "Магазин или торговля", "Онлайн-школа", "Другое"],
    tasksQ: "Что делается вручную?",
    tasks: ["Принимаю записи и заказы по телефону и в мессенджерах", "Перепечатываю данные из одного места в другое", "Считаю остатки и закупки в Excel", "Сверяю платежи, счета и документы", "Напоминаю клиентам и ловлю неявки", "Звоню и координирую сотрудников или водителей", "Собираю отчёты", "Отвечаю на одни и те же вопросы клиентов", "Открываю доступ к урокам и слежу, кто оплатил"],
    perWeek: "часов в неделю", hourly: "Стоимость одного рабочего часа", lossLabel: "Деньги, которые теряются в месяц на ошибках, неявках или потерях на складе", lossHint: "По желанию. Оставьте 0, если не знаете.", hourHint: "Час каждый рабочий день это 5 часов в неделю.",
    outHours: "Рутина, часов в месяц", outCost: "Это стоит вам в месяц", outFreed: "Если система возьмёт половину, сбережёте в месяц", outHoursFree: "Вернётся часов в месяц",
    compare: "Для сравнения:", payback: "При такой экономии она окупилась бы примерно за", months: "мес",
    disclaimer: "Ваши цифры и ваше допущение, а не обещание. Реальный результат зависит от бизнеса.", empty: "Выберите свой бизнес, и увидите расчёт.",
  },
  de: {
    title: "Was kostet Sie die Routine?", sub: "Haken Sie an, was Sie heute von Hand erledigen. Alles wird mit Ihren eigenen Zahlen berechnet.",
    sectorQ: "Ihr Geschäft", sectors: ["Restaurant oder Café", "Praxis oder Dienstleistung", "Logistik", "Laden oder Handel", "Online-Schule", "Anderes"],
    tasksQ: "Was wird von Hand erledigt?",
    tasks: ["Buchungen und Bestellungen per Telefon und Messenger annehmen", "Daten von einem Ort an einen anderen abtippen", "Bestand und Einkauf in Excel zählen", "Zahlungen, Rechnungen und Dokumente prüfen", "Kunden erinnern und Ausfälle nachverfolgen", "Mitarbeitende oder Fahrer anrufen und koordinieren", "Berichte erstellen", "Immer dieselben Kundenfragen beantworten", "Zugang zu Lektionen freischalten und Zahlungen nachhalten"],
    perWeek: "Stunden pro Woche", hourly: "Kosten einer Arbeitsstunde", lossLabel: "Geld, das monatlich durch Fehler, Ausfälle oder Lagerverluste verloren geht", lossHint: "Optional. Lassen Sie 0, wenn Sie es nicht wissen.", hourHint: "Eine Stunde pro Arbeitstag sind 5 Stunden pro Woche.",
    outHours: "Routine, Stunden pro Monat", outCost: "Das kostet Sie pro Monat", outFreed: "Übernimmt ein System die Hälfte, sparen Sie im Monat", outHoursFree: "Stunden zurück pro Monat",
    compare: "Zum Vergleich:", payback: "Bei dieser Ersparnis hätte es sich in etwa amortisiert nach", months: "Monaten",
    disclaimer: "Ihre eigenen Zahlen und Ihre eigene Annahme, kein Versprechen. Echte Ergebnisse hängen vom Unternehmen ab.", empty: "Wählen Sie Ihr Geschäft, dann sehen Sie die Rechnung.",
  },
  fr: {
    title: "Combien vous coûte la routine ?", sub: "Cochez ce que vous faites à la main aujourd'hui. Tout est calculé à partir de vos propres chiffres.",
    sectorQ: "Votre activité", sectors: ["Restaurant ou café", "Clinique ou services", "Logistique", "Boutique ou commerce", "École en ligne", "Autre"],
    tasksQ: "Qu'est-ce qui se fait à la main ?",
    tasks: ["Prendre réservations et commandes par téléphone et messageries", "Ressaisir des données d'un endroit à un autre", "Compter stock et achats dans Excel", "Vérifier paiements, factures et documents", "Rappeler les clients et relancer les absences", "Appeler et coordonner le personnel ou les chauffeurs", "Construire des rapports", "Répondre aux mêmes questions des clients", "Ouvrir l'accès aux leçons et suivre qui a payé"],
    perWeek: "heures par semaine", hourly: "Coût d'une heure de travail", lossLabel: "Argent perdu chaque mois en erreurs, absences ou pertes de stock", lossHint: "Facultatif. Laissez 0 si vous ne savez pas.", hourHint: "Une heure chaque jour ouvré, c'est 5 heures par semaine.",
    outHours: "Routine, heures par mois", outCost: "Cela vous coûte par mois", outFreed: "Si un système en prend la moitié, vous gagnez par mois", outHoursFree: "Heures récupérées par mois",
    compare: "À titre de comparaison :", payback: "Avec cette économie, il serait rentabilisé en environ", months: "mois",
    disclaimer: "Vos chiffres et votre hypothèse, pas une promesse. Les résultats réels dépendent de l'entreprise.", empty: "Choisissez votre activité pour voir le calcul.",
  },
  sk: {
    title: "Koľko vás stojí rutina?", sub: "Zaškrtnite, čo robíte ručne. Všetko sa počíta z vašich vlastných čísel.",
    sectorQ: "Váš biznis", sectors: ["Reštaurácia alebo kaviareň", "Ambulancia alebo služby", "Logistika", "Obchod", "Online škola", "Iné"],
    tasksQ: "Čo sa robí ručne?",
    tasks: ["Prijímam rezervácie a objednávky telefonicky a cez messengery", "Prepisujem údaje z jedného miesta na druhé", "Počítam zásoby a nákupy v Exceli", "Kontrolujem platby, faktúry a dokumenty", "Pripomínam zákazníkom a riešim zmeškané návštevy", "Volám a koordinujem zamestnancov alebo vodičov", "Zostavujem reporty", "Odpovedám na tie isté otázky zákazníkov", "Sprístupňujem lekcie a sledujem, kto zaplatil"],
    perWeek: "hodín týždenne", hourly: "Cena jednej pracovnej hodiny", lossLabel: "Peniaze, ktoré mesačne strácate na chybách, zmeškaných návštevách alebo stratách na sklade", lossHint: "Nepovinné. Nechajte 0, ak neviete.", hourHint: "Hodina každý pracovný deň je 5 hodín týždenne.",
    outHours: "Rutina, hodín mesačne", outCost: "Stojí vás to mesačne", outFreed: "Ak systém prevezme polovicu, ušetríte mesačne", outHoursFree: "Hodín späť mesačne",
    compare: "Na porovnanie:", payback: "Pri tejto úspore by sa vrátil približne za", months: "mesiacov",
    disclaimer: "Vaše čísla a váš predpoklad, nie sľub. Skutočné výsledky závisia od biznisu.", empty: "Vyberte svoj biznis a uvidíte výpočet.",
  },
  cs: {
    title: "Kolik vás stojí rutina?", sub: "Zaškrtněte, co děláte ručně. Vše se počítá z vašich vlastních čísel.",
    sectorQ: "Váš byznys", sectors: ["Restaurace nebo kavárna", "Ordinace nebo služby", "Logistika", "Obchod", "Online škola", "Jiné"],
    tasksQ: "Co se dělá ručně?",
    tasks: ["Přijímám rezervace a objednávky telefonicky a přes messengery", "Přepisuji údaje z jednoho místa na druhé", "Počítám zásoby a nákupy v Excelu", "Kontroluji platby, faktury a dokumenty", "Připomínám zákazníkům a řeším zmeškané návštěvy", "Volám a koordinuji zaměstnance nebo řidiče", "Sestavuji reporty", "Odpovídám na stejné otázky zákazníků", "Zpřístupňuji lekce a sleduji, kdo zaplatil"],
    perWeek: "hodin týdně", hourly: "Cena jedné pracovní hodiny", lossLabel: "Peníze, které měsíčně ztrácíte na chybách, zmeškaných návštěvách nebo ztrátách na skladě", lossHint: "Nepovinné. Nechte 0, pokud nevíte.", hourHint: "Hodina každý pracovní den je 5 hodin týdně.",
    outHours: "Rutina, hodin měsíčně", outCost: "Stojí vás to měsíčně", outFreed: "Když systém převezme polovinu, ušetříte měsíčně", outHoursFree: "Hodin zpět měsíčně",
    compare: "Pro srovnání:", payback: "Při této úspoře by se vrátil přibližně za", months: "měsíců",
    disclaimer: "Vaše čísla a váš předpoklad, ne slib. Skutečné výsledky závisí na byznysu.", empty: "Vyberte svůj byznys a uvidíte výpočet.",
  },
  kk: {
    title: "Күнделікті жұмыс сізге қанша тұрады?", sub: "Қазір қолмен істейтініңізді белгілеңіз. Бәрі сіздің сандарыңыз бойынша есептеледі.",
    sectorQ: "Бизнесіңіз", sectors: ["Мейрамхана немесе кафе", "Клиника немесе қызмет", "Логистика", "Дүкен немесе сауда", "Онлайн мектеп", "Басқа"],
    tasksQ: "Қолмен не істеледі?",
    tasks: ["Жазылулар мен тапсырыстарды телефонмен және мессенджерлермен қабылдаймын", "Деректерді бір жерден екінші жерге қайта теремін", "Қалдық пен сатып алуды Excel-де санаймын", "Төлемдерді, шоттар мен құжаттарды тексеремін", "Клиенттерге еске саламын, келмей қалғандармен жұмыс істеймін", "Қызметкерлерге немесе жүргізушілерге қоңырау шалып, үйлестіремін", "Есептер жинаймын", "Клиенттердің бірдей сұрақтарына жауап беремін", "Сабаққа қолжетімділік ашамын және кім төлегенін қадағалаймын"],
    perWeek: "аптасына сағат", hourly: "Бір жұмыс сағатының құны", lossLabel: "Айына қателерге, келмей қалуға немесе қойма шығындарына кететін ақша", lossHint: "Міндетті емес. Білмесеңіз 0 қалдырыңыз.", hourHint: "Әр жұмыс күні бір сағат аптасына 5 сағат болады.",
    outHours: "Күнделікті жұмыс, айына сағат", outCost: "Бұл сізге айына тұрады", outFreed: "Жартысын жүйе өзіне алса, айына үнемдейсіз", outHoursFree: "Айына қайтатын сағат",
    compare: "Салыстыру үшін:", payback: "Осындай үнемдеумен ол шамамен мына мерзімде өтелер еді:", months: "ай",
    disclaimer: "Сіздің сандарыңыз бен болжамыңыз, уәде емес. Нақты нәтиже бизнеске байланысты.", empty: "Бизнесіңізді таңдаңыз, есепті көресіз.",
  },
};
