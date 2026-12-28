// Icons: Phosphor (MIT).
var ICON = {
  whatsapp: "M152.58,145.23l23,11.48A24,24,0,0,1,152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155ZM232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-40,24a8,8,0,0,0-4.42-7.16l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88A40,40,0,0,0,192,152Z",
  telegram: "M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19ZM175.53,208,92.85,135.5l119-85.29Z",
  phone: "M231.88,175.08A56.26,56.26,0,0,1,176,224C96.6,224,32,159.4,32,80A56.26,56.26,0,0,1,80.92,24.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,117.39,96c-.18.27-.37.52-.57.77L96,121.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,231.88,175.08Z",
  mail: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z",
  back: "M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z",
  plus: "M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z",
  out: "M124,216a12,12,0,0,1-12,12H48a12,12,0,0,1-12-12V40A12,12,0,0,1,48,28h64a12,12,0,0,1,0,24H60V204h52A12,12,0,0,1,124,216Zm108.49-96.49-40-40a12,12,0,0,0-17,17L195,116H112a12,12,0,0,0,0,24h83l-19.52,19.51a12,12,0,0,0,17,17l40-40A12,12,0,0,0,232.49,119.51Z",
};
/* Mirelli CRM: leads and visit statistics. Plain ES5 so that it also runs on an old iPhone.
   Everything typed by visitors goes through esc() before it becomes HTML; the page's CSP forbids inline scripts and styles. */
(function () {
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function (x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
var ic = function (n) { return '<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="' + ICON[n] + '"/></svg>'; };
var plural = function (n, a, b, c) { var m = n % 100, k = n % 10; return m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c; };

var STATUS = [["new", "Новые", "Новая"], ["work", "В работе", "В работе"], ["won", "Клиенты", "Клиент"], ["lost", "Отказ", "Отказ"], ["spam", "Спам", "Спам"]];
var NEED = { site: "Сайт", bot: "Telegram-бот", booking: "Запись и заказы", system: "Система для бизнеса", integration: "Связать программы", unsure: "Пока не знает" };
var WAY = { whatsapp: "WhatsApp", telegram: "Telegram", phone: "Звонок", email: "Почта" };
var DEMO = { restaurant: "Демо ресторана", garage: "Демо записи", botfactory: "Демо Telegram", dizeltrade: "Демо DizelTrade", clinic: "Демо Clinio", spaces: "Демо Gatehouse", rentoworld: "Демо RentoWorld", tradinglearn: "Демо TradingLearn", shipter: "Демо Shipter", storage: "Демо Storage", caspianflow: "Демо CaspianFlow", hr: "Демо HR", zakupki: "Демо закупок" };
var ACT = { demo_start: "начал демо", demo_step: "шаг", demo_done: "прошёл демо до конца", calc: "считал выгоду", form_open: "открыл форму", form_send: "оставил контакт", form_fail: "форма не отправилась", wa: "нажал WhatsApp", tg: "нажал Telegram", mail: "нажал почту", call: "нажал звонок", demo_open: "перешёл в демо" };
var DEVICE = { phone: "Телефон", desktop: "Компьютер", tablet: "Планшет" };
var HELLO = {
  ru: "Здравствуйте{n}! Это Mirelli Studio. Вы оставили заявку на нашем сайте.", kk: "Сәлеметсіз бе{n}! Бұл Mirelli Studio. Сіз біздің сайтта өтінім қалдырдыңыз.",
  en: "Hello{n}! This is Mirelli Studio. You left a request on our website.", de: "Guten Tag{n}! Hier ist Mirelli Studio. Sie haben auf unserer Website eine Anfrage gesendet.",
  fr: "Bonjour{n} ! Ici Mirelli Studio. Vous avez laissé une demande sur notre site.", sk: "Dobrý deň{n}! Tu je Mirelli Studio. Nechali ste nám dopyt na webe.", cs: "Dobrý den{n}! Tady Mirelli Studio. Nechali jste nám poptávku na webu."
};

var S = { view: "leads", filter: "new", q: "", leads: null, id: "", lead: null, days: 7, stats: null, adding: false, telegram: true };

function api(path, body) {
  var o = { credentials: "same-origin", headers: { "x-crm": "1" } };
  if (body) { o.method = "POST"; o.headers["content-type"] = "application/json"; o.body = JSON.stringify(body); }
  return fetch("/crm-api" + path, o).then(function (r) {
    return r.json().then(function (j) {
      if (r.status === 401 && path !== "/login") { login(); throw new Error("login"); }
      if (!r.ok) { var e = new Error(j.error || "error"); e.status = r.status; throw e; }
      return j;
    });
  });
}
var tipTimer;
function tip(text) { var t = $("#tip"); t.textContent = text; t.classList.add("on"); clearTimeout(tipTimer); tipTimer = setTimeout(function () { t.classList.remove("on"); }, 2600); }
function failed(e) { if (e.message !== "login") tip("Не получилось. Проверьте связь и повторите."); }

/* time */
var two = function (n) { return ("0" + n).slice(-2); };
var MONTH = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
function when(t) {
  var d = new Date(t), n = new Date(), day = function (x) { return new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(); };
  var diff = Math.round((day(n) - day(d)) / 86400000), hm = two(d.getHours()) + ":" + two(d.getMinutes());
  if (diff === 0) return "сегодня " + hm;
  if (diff === 1) return "вчера " + hm;
  if (diff === -1) return "завтра " + hm;
  return d.getDate() + " " + MONTH[d.getMonth()] + " " + hm;
}
function ago(t) {
  var m = Math.floor((Date.now() - t) / 60000);
  if (m < 1) return "только что";
  if (m < 60) return m + " мин назад";
  if (m < 60 * 12) { var h = Math.floor(m / 60); return h + " " + plural(h, "час", "часа", "часов") + " назад"; }
  return when(t);
}
function dur(s) { return s < 60 ? s + " с" : Math.floor(s / 60) + " мин" + (s % 60 && s < 600 ? " " + (s % 60) + " с" : ""); }
function dayName(iso) { var p = iso.split("-"); return +p[2] + " " + MONTH[+p[1] - 1]; }

/* names of pages */
function place(h, p) {
  if (h) return DEMO[h] || "Демо " + h;
  var m = /^\/(?:(ru|kk|de|fr|sk|cs)(?=\/|$))?\/?(.*?)\/?$/.exec(p), x = m ? m[2] : p;
  if (!x) return "Главная";
  if (x === "price") return "Цены";
  if (x === "privacy") return "Политика";
  if (x === "blog") return "Статьи";
  if (x.indexOf("blog/") === 0) return "Статья " + x.slice(5);
  if (x.indexOf("for/") === 0) return "Отрасль " + x.slice(4);
  if (x.indexOf("work/") === 0) return "Проект " + x.slice(5);
  if (x.indexOf("services/") === 0) return "Услуга " + x.slice(9);
  return x;
}
function source(s) {
  if (!s) return "Прямой заход";
  if (/google/.test(s)) return "Google";
  if (/yandex|ya\.ru/.test(s)) return "Яндекс";
  if (/bing/.test(s)) return "Bing";
  if (/instagram/.test(s)) return "Instagram";
  if (/chatgpt|openai/.test(s)) return "ChatGPT";
  if (/t\.me|telegram/.test(s)) return "Telegram";
  return s;
}

/* login */
function login(msg) {
  S.lead = null; S.leads = null;
  $("#app").innerHTML = '<form class="login" id="login"><img src="/icon.png" alt="" width="64" height="64"><h1>Mirelli CRM</h1>' +
    '<input class="vh" type="text" name="username" value="mirelli" autocomplete="username" tabindex="-1" aria-hidden="true">' +
    '<label class="lab" for="pw">Пароль</label><input class="in" id="pw" type="password" autocomplete="current-password" required>' +
    '<p class="err" role="alert">' + esc(msg || "") + '</p><button class="btn pri w">Войти</button></form>';
}

/* frame */
function frame() {
  if ($("#main")) return;
  $("#app").innerHTML = '<header class="top"><img src="/icon.png" alt="Mirelli CRM" width="34" height="34"><nav class="seg" aria-label="Разделы">' +
    '<button data-a="view" data-v="leads">Заявки<b id="cnt"></b></button><button data-a="view" data-v="stats">Аналитика</button></nav><span class="sp"></span>' +
    '<button class="icon" data-a="out" aria-label="Выйти">' + ic("out") + '</button></header><main id="main"></main>';
}
function nav() {
  var n = (S.leads || []).filter(function (l) { return !l.seen && l.status !== "spam"; }).length;
  $("#cnt").textContent = n || "";
  document.title = (n ? "(" + n + ") " : "") + "Mirelli CRM";
  $$(".top .seg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === S.view)); });
}

/* leads */
function shown() {
  var q = S.q.trim().toLowerCase();
  return (S.leads || []).filter(function (l) {
    if (q) return [l.name, l.contact, l.phone, l.tg, l.email, l.msg, l.brand, NEED[l.need]].join(" ").toLowerCase().indexOf(q) >= 0;
    return l.status === S.filter;
  });
}
function row(l) {
  return '<li><button class="lead' + (l.id === S.id ? " cur" : "") + (l.seen ? "" : " fresh") + '" data-a="open" data-v="' + l.id + '"><span class="l1"><b>' + esc(l.name || l.contact) + '</b><time>' + ago(l.upd) + '</time></span>' +
    '<span class="l2">' + esc([NEED[l.need], l.brand].filter(Boolean).join(", ") || WAY[l.how]) + "</span>" +
    (l.msg ? '<span class="l3">' + esc(l.msg) + "</span>" : "") +
    (l.remind ? '<span class="l3 rem">Напомнить ' + when(l.remind) + "</span>" : "") + "</button></li>";
}
function drawList() {
  var list = shown(), count = {};
  (S.leads || []).forEach(function (l) { count[l.status] = (count[l.status] || 0) + 1; });
  $("#filters").innerHTML = STATUS.filter(function (s) { return s[0] !== "spam" || count.spam; }).map(function (s) {
    return '<button class="chip" data-a="filter" data-v="' + s[0] + '" aria-pressed="' + (!S.q && S.filter === s[0]) + '">' + s[1] + (count[s[0]] ? " <i>" + count[s[0]] + "</i>" : "") + "</button>";
  }).join("");
  $("#list").innerHTML = list.length ? list.map(row).join("") : '<li class="none">' + (S.q ? "Ничего не нашлось." : S.leads.length ? "Здесь пусто." : "Заявок пока нет. Как только кто-то оставит контакт на сайте, в демо или в боте, он появится здесь и придёт вам в Telegram.") + "</li>";
  nav();
}
function drawLeads() {
  $("#main").className = "leads" + (S.id || S.adding ? " has" : "");
  $("#main").innerHTML = '<section class="left"><div class="tools"><input class="in" id="q" type="search" placeholder="Имя, номер, слово" aria-label="Поиск" value="' + esc(S.q) + '"><button class="btn" data-a="add">' + ic("plus") + "<span>Добавить</span></button></div>" +
    (S.telegram ? "" : '<p class="warn">Telegram не настроен: заявки сохраняются здесь, но уведомления не приходят.</p>') +
    '<div class="chips" id="filters"></div><ul id="list"></ul><p class="foot"><a href="/crm-api/export.csv">Скачать все заявки таблицей</a></p></section><section class="right" id="card"></section>';
  drawList(); drawCard();
}
function reach(l) {
  var hi = (HELLO[l.lang] || HELLO.en).replace("{n}", l.name ? ", " + l.name : ""), out = [];
  if (l.phone) out.push(["whatsapp", "https://wa.me/" + l.phone + "?text=" + encodeURIComponent(hi), "WhatsApp"]);
  if (l.tg) out.push(["telegram", "https://t.me/" + l.tg, "Telegram"]);
  if (l.phone) out.push(["phone", "tel:+" + l.phone, "Позвонить"]);
  if (l.email) out.push(["mail", "mailto:" + l.email + "?subject=" + encodeURIComponent("Mirelli Studio") + "&body=" + encodeURIComponent(hi), "Почта"]);
  var first = { whatsapp: "whatsapp", telegram: "telegram", phone: "phone", email: "mail" }[l.how];
  out.sort(function (a, b) { return (b[0] === first) - (a[0] === first); });
  return out.map(function (x, i) { return '<a class="btn' + (i ? "" : " pri") + '" href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + ic(x[0]) + "<span>" + x[2] + "</span></a>"; }).join("");
}
function acts(list) {
  return list.map(function (a) { return ACT[a[0]] ? ACT[a[0]] + (a[1] ? ": " + a[1] : "") : ""; }).filter(function (x, i, all) { return x && all.indexOf(x) === i; }).join(", ");
}
function steps(list) {
  return list.map(function (s) { var a = acts(s.acts); return '<li><span class="t">' + two(new Date(s.t).getHours()) + ":" + two(new Date(s.t).getMinutes()) + "</span><span><b>" + esc(place(s.h, s.p)) + "</b>" + (s.sec ? " " + dur(s.sec) : "") + (a ? "<br><small>" + esc(a) + "</small>" : "") + "</span></li>"; }).join("");
}
var LOG = { in: "Клиент", note: "Заметка", status: "Статус", sys: "" };
function drawCard() {
  var el = $("#card"), l = S.lead;
  if (!el) return;
  if (S.adding) {
    el.innerHTML = '<form class="card" id="addform"><button type="button" class="icon back" data-a="close" aria-label="Назад">' + ic("back") + "</button><h2>Новая заявка вручную</h2><p class=\"mut\">Для тех, кто написал вам сразу в WhatsApp или позвонил.</p>" +
      '<label class="lab" for="an">Имя</label><input class="in" id="an" autocomplete="off">' +
      '<label class="lab" for="ah">Как связаться</label><select class="in" id="ah"><option value="whatsapp">WhatsApp</option><option value="telegram">Telegram</option><option value="phone">Звонок</option><option value="email">Почта</option></select>' +
      '<label class="lab" for="ac">Номер, ник или адрес</label><input class="in" id="ac" autocomplete="off" required>' +
      '<label class="lab" for="ad">Что нужно</label><select class="in" id="ad"><option value="">Не указано</option>' + Object.keys(NEED).map(function (k) { return '<option value="' + k + '">' + NEED[k] + "</option>"; }).join("") + "</select>" +
      '<label class="lab" for="am">Комментарий</label><textarea class="in" id="am" rows="3"></textarea><p class="err" role="alert" id="aerr"></p><button class="btn pri w">Сохранить</button></form>';
    return;
  }
  if (!l) { el.innerHTML = '<p class="none">Выберите заявку слева.</p>'; return; }
  var facts = [["Нужно", NEED[l.need]], ["Бизнес", l.brand], ["В демо выбрал", l.extra], ["Пришёл из", l.demo ? DEMO[l.demo] || l.demo : l.page ? place("", l.page) : ""], ["Источник", l.from ? source(l.from) : ""], ["Откуда", [l.place, DEVICE[l.device]].filter(Boolean).join(", ")], ["Язык", (l.lang || "").toUpperCase()]].filter(function (x) { return x[1]; });
  el.innerHTML = '<div class="card"><button class="icon back" data-a="close" aria-label="Назад">' + ic("back") + "</button>" +
    "<h2>" + esc(l.name || "Без имени") + '</h2><p class="contact">' + WAY[l.how] + ": <b>" + esc(l.contact) + '</b></p><div class="reach">' + reach(l) + "</div>" +
    (l.bot ? '<p class="mut">Этот человек писал боту: ему можно ответить реплаем на сообщение бота.</p>' : "") +
    '<div class="chips st">' + STATUS.map(function (s) { return '<button class="chip" data-a="status" data-v="' + s[0] + '" aria-pressed="' + (l.status === s[0]) + '">' + s[2] + "</button>"; }).join("") + "</div>" +
    (l.msg ? '<p class="msg">' + esc(l.msg) + "</p>" : "") +
    '<dl class="facts">' + facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
    '<h3>Напомнить мне в Telegram</h3>' + (l.remind ? '<p class="remset">' + when(l.remind) + ' <button class="txt" data-a="remind" data-v="0">убрать</button></p>' : "") +
    '<div class="chips"><button class="chip" data-a="remind" data-v="1h">Через час</button><button class="chip" data-a="remind" data-v="d1">Завтра в 10:00</button><button class="chip" data-a="remind" data-v="d3">Через 3 дня</button><button class="chip" data-a="remind" data-v="d7">Через неделю</button></div>' +
    '<h3>Сумма</h3><div class="line"><input class="in" id="sum" aria-label="Сумма" placeholder="Например, 400 000 ₸" value="' + esc(l.sum) + '"><button class="btn" data-a="sum">Сохранить</button></div>' +
    '<h3>История</h3><form class="line" id="noteform"><input class="in" id="note" aria-label="Заметка" placeholder="О чём договорились" autocomplete="off"><button class="btn">Записать</button></form>' +
    '<ul class="log">' + l.log.slice().reverse().map(function (x) { return '<li><time>' + when(x.t) + (LOG[x.k] ? ", " + LOG[x.k].toLowerCase() : "") + "</time><p>" + esc(x.k === "status" ? (STATUS.filter(function (s) { return s[0] === x.x; })[0] || ["", "", x.x])[2] : x.x) + "</p></li>"; }).join("") + "</ul>" +
    (l.trail && l.trail.length ? '<h3>Что смотрел перед заявкой</h3><ol class="trail">' + steps(l.trail) + "</ol>" : "") +
    '<p class="foot"><button class="txt danger" data-a="del">Удалить заявку и данные человека</button></p></div>';
}
function openLead(id) {
  S.id = id; S.adding = false;
  if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  return api("/leads/" + id).then(function (l) {
    S.lead = l;
    (S.leads || []).forEach(function (x) { if (x.id === id) x.seen = true; });
    drawLeads();
    if (innerWidth < 900) window.scrollTo(0, 0);
  }).catch(function (e) { if (e.status === 404) { S.id = ""; S.lead = null; history.replaceState(null, "", "/"); drawLeads(); } else failed(e); });
}
function change(body, text) {
  return api("/leads/" + S.id, body).then(function (l) {
    l.trail = S.lead.trail; S.lead = l;
    S.leads = S.leads.map(function (x) { return x.id === l.id ? l : x; });
    drawList(); drawCard();
    if (text) tip(text);
  }).catch(failed);
}
function load() {
  return api("/leads").then(function (r) {
    S.leads = r.leads; S.telegram = r.telegram;
    return r;
  });
}

/* statistics */
function delta(now, was, days) {
  if (!was) return "";
  var p = Math.round((now - was) / was * 100);
  return '<small>' + (p > 0 ? "+" : "") + p + "% к прошл" + (days === 1 ? "ому дню" : "ому периоду") + "</small>";
}
function bars(title, list, name, extra) {
  if (!list.length) return "";
  var max = Math.max.apply(null, list.map(function (x) { return x.n; }));
  return '<section class="box"><h2>' + title + '</h2><ul class="bars">' + list.map(function (x) {
    return '<li><span class="bl"><span>' + esc(name(x.k)) + "</span><b>" + x.n + "</b></span><i data-w=\"" + Math.max(1, Math.round(x.n / max * 100)) + '"></i>' + (extra ? "<small>" + extra(x) + "</small>" : "") + "</li>";
  }).join("") + "</ul></section>";
}
function weekly(d) {
  if (d.length <= 31) return d.map(function (x) { return { name: dayName(x.day), n: x.visitors, leads: x.leads }; });
  var out = [];
  for (var i = d.length; i > 0; i -= 7) { var w = d.slice(Math.max(0, i - 7), i); out.unshift({ name: dayName(w[0].day) + " - " + dayName(w[w.length - 1].day), n: w.reduce(function (a, x) { return a + x.visitors; }, 0), leads: w.reduce(function (a, x) { return a + x.leads; }, 0) }); }
  return out;
}
function nice(m) { var p = Math.pow(10, Math.floor(Math.log(m) / Math.LN10)), k = m / p; return Math.max(4, (k <= 1 ? 1 : k <= 2 ? 2 : k <= 5 ? 5 : 10) * p); }
function chart(d) {
  var W = 720, H = 220, L = 34, B = 26, T = 10, data = weekly(d), max = nice(Math.max.apply(null, data.map(function (x) { return x.n; })) || 1);
  var step = (W - L) / data.length, w = Math.min(24, step - 2), y = function (n) { return T + (H - T - B) * (1 - n / max); }, base = y(0);
  var s = [0, max / 2, max].map(function (n) { return '<line class="grid" x1="' + L + '" x2="' + W + '" y1="' + y(n) + '" y2="' + y(n) + '"/><text class="ax" x="' + (L - 8) + '" y="' + (y(n) + 4) + '" text-anchor="end">' + Math.round(n) + "</text>"; }).join("");
  var every = Math.ceil(data.length / 6);
  data.forEach(function (x, i) {
    var cx = L + step * i + step / 2, h = base - y(x.n), r = Math.min(4, h, w / 2), l = cx - w / 2;
    s += '<g class="col" tabindex="0" data-tip="' + esc(x.name) + '" data-n="' + x.n + '" data-l="' + x.leads + '" aria-label="' + esc(x.name) + ": " + x.n + '"><rect class="hit" x="' + (L + step * i) + '" y="' + T + '" width="' + step + '" height="' + (H - T - B) + '"/>' +
      (x.n ? '<path d="M' + l + " " + base + "V" + (base - h + r) + "a" + r + " " + r + " 0 0 1 " + r + " " + -r + "h" + (w - 2 * r) + "a" + r + " " + r + " 0 0 1 " + r + " " + r + "V" + base + 'z"/>' : "") + "</g>";
    if (i % every === 0) s += '<text class="ax" x="' + cx + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(x.name.split(" - ")[0]) + "</text>";
  });
  return '<section class="box wide"><h2>Посетители ' + (d.length > 31 ? "по неделям" : "по дням") + '</h2><div class="plot"><svg viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="Посетители">' + s + '</svg><div class="ctip" id="ctip"></div></div>' +
    '<details class="tbl"><summary>Показать таблицей</summary><table><thead><tr><th>Дата</th><th>Посетители</th><th>Заявки</th></tr></thead><tbody>' + data.slice().reverse().map(function (x) { return "<tr><td>" + esc(x.name) + "</td><td>" + x.n + "</td><td>" + x.leads + "</td></tr>"; }).join("") + "</tbody></table></details></section>";
}
function drawStats() {
  $("#main").className = "stats";
  var s = S.stats, head = '<div class="chips" role="group" aria-label="Период">' + [[1, "Сегодня"], [7, "7 дней"], [30, "30 дней"], [90, "90 дней"]].map(function (d) { return '<button class="chip" data-a="days" data-v="' + d[0] + '" aria-pressed="' + (S.days === d[0]) + '">' + d[1] + "</button>"; }).join("") + "</div>";
  if (!s) { $("#main").innerHTML = head + '<p class="none">Считаем…</p>'; return; }
  if (!s.visitors && !s.leads) { $("#main").innerHTML = head + '<p class="none">За этот период посетителей не было. Ваши собственные заходы сюда не попадают.</p>'; nav(); return; }
  var pc = function (n) { return s.funnel.visitors ? Math.round(n / s.funnel.visitors * 100) + "% посетителей" : ""; };
  var kv = function (list) { return list.map(function (x) { return { k: x[0], n: x[1] }; }); };
  var click = [["wa", "WhatsApp"], ["tg", "Telegram"], ["mail", "Почта"], ["call", "Звонок"]].filter(function (x) { return s.clicks[x[0]]; }).map(function (x) { return { k: x[1], n: s.clicks[x[0]] }; });
  var same = function (x) { return x; };
  $("#main").innerHTML = head + '<dl class="kpi">' +
    "<div><dt>Посетители</dt><dd>" + s.visitors + delta(s.visitors, s.before.visitors, S.days) + "</dd></div>" +
    "<div><dt>Заявки</dt><dd>" + s.leads + delta(s.leads, s.before.leads, S.days) + "</dd></div>" +
    "<div><dt>Среднее время</dt><dd>" + dur(s.avg) + delta(s.avg, s.before.avg, S.days) + "</dd></div>" +
    "<div><dt>Визиты</dt><dd>" + s.visits + delta(s.visits, s.before.visits, S.days) + "</dd></div></dl>" +
    '<div class="grid2">' + (S.days > 1 ? chart(s.perDay) : "") +
    bars("Путь до заявки", [{ k: "Зашли на сайт", n: s.funnel.visitors }, { k: "Открыли демо", n: s.funnel.demo }, { k: "Открыли форму", n: s.funnel.form }, { k: "Оставили контакт", n: s.funnel.lead }], same, function (x) { return x.n === s.funnel.visitors && x.k === "Зашли на сайт" ? "" : pc(x.n); }) +
    bars("Нажали кнопку связи", click, same) +
    bars("Демо", s.demos, function (k) { return place(k, "/"); }, function (x) { return "в среднем " + dur(x.avg) + (x.done ? ", до конца прошли " + x.done : ""); }) +
    bars("Страницы", s.pages, function (k) { return place("", k); }, function (x) { return "в среднем " + dur(x.avg); }) +
    bars("Откуда пришли", kv(s.sources), source) +
    bars("Страны", kv(s.places), function (k) { return k || "Не определено"; }) +
    bars("Устройства", kv(s.devices), function (k) { return DEVICE[k] || k; }) + "</div>" +
    '<section class="box"><h2>Последние визиты</h2><ul class="feed">' + s.feed.slice(0, S.feed || 15).map(function (v) {
      return "<li><details><summary><span><b>" + when(v.t) + "</b> " + esc([v.place, DEVICE[v.d], source(v.from)].filter(Boolean).join(", ")) + '</span><span class="fd">' + dur(v.sec) + (v.lead ? '<button class="txt" data-a="open" data-v="' + v.lead + '">заявка</button>' : "") + '</span></summary><ol class="trail">' + steps(v.steps) + "</ol></details></li>";
    }).join("") + "</ul>" + (s.feed.length > (S.feed || 15) ? '<button class="btn" data-a="morefeed">Показать ещё</button>' : "") + "</section>";
  // Widths are set here because the page's CSP forbids style attributes.
  $$("[data-w]").forEach(function (e) { e.style.width = e.dataset.w + "%"; });
  nav();
}
function loadStats() {
  $("#main").classList.add("wait");
  return api("/stats?days=" + S.days).then(function (r) { S.stats = r; if (S.view === "stats") drawStats(); }).catch(failed).then(function () { $("#main").classList.remove("wait"); });
}
function hover(e) {
  var g = e.target.closest ? e.target.closest(".col") : null, t = $("#ctip");
  if (!t) return;
  if (!g) { t.classList.remove("on"); return; }
  t.textContent = "";
  var b = document.createElement("b"); b.textContent = g.dataset.n + " " + plural(+g.dataset.n, "посетитель", "посетителя", "посетителей");
  t.appendChild(b);
  t.appendChild(document.createTextNode(g.dataset.tip + (+g.dataset.l ? ", заявок: " + g.dataset.l : "")));
  var p = $(".plot").getBoundingClientRect(), r = g.getBoundingClientRect(), x = r.left + r.width / 2 - p.left;
  t.style.left = Math.max(80, Math.min(p.width - 80, x)) + "px";
  t.classList.add("on");
}

/* actions */
var DO = {
  view: function (v) { S.view = v; if (v === "stats") { drawStats(); loadStats(); } else drawLeads(); nav(); },
  filter: function (v) { S.filter = v; S.q = ""; $("#q").value = ""; drawList(); },
  open: function (v) { S.view = "leads"; openLead(v).then(nav); },
  close: function () { S.id = ""; S.lead = null; S.adding = false; history.replaceState(null, "", "/"); drawLeads(); },
  add: function () { S.adding = true; S.id = ""; S.lead = null; drawLeads(); $("#an").focus(); },
  status: function (v) { change({ status: v }, "Статус изменён"); },
  sum: function () { change({ sum: $("#sum").value }, "Сумма сохранена"); },
  remind: function (v) {
    var d = new Date();
    if (v === "1h") d.setHours(d.getHours() + 1);
    else if (v[0] === "d") { d.setDate(d.getDate() + +v.slice(1)); d.setHours(10, 0, 0, 0); }
    change({ remind: v === "0" ? 0 : d.getTime() }, v === "0" ? "Напоминание убрано" : "Напомним " + when(d.getTime()));
  },
  del: function () { if (confirm("Удалить заявку, историю и визиты этого человека? Вернуть будет нельзя.")) api("/leads/" + S.id + "/delete", {}).then(function () { S.leads = S.leads.filter(function (l) { return l.id !== S.id; }); DO.close(); tip("Удалено"); }).catch(failed); },
  morefeed: function () { S.feed = (S.feed || 15) + 30; drawStats(); },
  days: function (v) { S.days = +v; S.feed = 0; $$("[data-a=days]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === v)); }); loadStats(); },
  out: function () { api("/logout", {}).then(function () { login(); }).catch(failed); }
};
document.addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest("[data-a]") : null;
  if (b) { if (b.closest("summary")) e.preventDefault(); DO[b.dataset.a](b.dataset.v); }
});
document.addEventListener("input", function (e) { if (e.target.id === "q") { S.q = e.target.value; drawList(); } });
document.addEventListener("submit", function (e) {
  e.preventDefault();
  if (e.target.id === "login") {
    var pw = $("#pw").value;
    api("/login", { password: pw }).then(start).catch(function (x) {
      login(x.status === 401 ? "Пароль не подошёл." : x.status === 429 ? "Слишком много попыток. Подождите 15 минут." : x.message === "no_password" ? "На сервере ещё не задан пароль CRM_PASSWORD." : "Нет связи с сервером.");
      $("#pw").focus();
    });
  }
  if (e.target.id === "noteform" && $("#note").value.trim()) change({ note: $("#note").value }, "Записано");
  if (e.target.id === "addform") {
    api("/leads", { name: $("#an").value, how: $("#ah").value, contact: $("#ac").value, need: $("#ad").value, msg: $("#am").value })
      .then(function (r) { return load().then(function () { S.filter = "new"; return openLead(r.id); }); })
      .catch(function (x) { if (x.message === "contact") { $("#aerr").textContent = "Проверьте номер, ник или адрес."; $("#ac").focus(); } else failed(x); });
  }
});
document.addEventListener("pointermove", hover);
document.addEventListener("focusin", hover);
document.addEventListener("touchstart", hover);
window.addEventListener("hashchange", function () { var id = location.hash.slice(1); if (id && id !== S.id && S.leads) { S.view = "leads"; load().then(function () { return openLead(id); }).catch(failed); } });

function start() {
  load().then(function (r) {
    frame();
    var id = location.hash.slice(1), l = r.leads.filter(function (x) { return x.id === id; })[0];
    if (l) { S.filter = l.status; openLead(id).then(nav); return; }
    if (!r.leads.some(function (x) { return x.status === "new"; }) && r.leads.length) S.filter = r.leads.some(function (x) { return x.status === "work"; }) ? "work" : r.leads[0].status;
    drawLeads();
  }).catch(function (e) { if (e.message !== "login") { $("#app").innerHTML = '<p class="boot">Нет связи с сервером. Обновите страницу.</p>'; } });
}
// New requests appear by themselves; the open card is left alone so that nothing being typed is lost.
setInterval(function () {
  if (document.hidden || !S.leads) return;
  load().then(function () { if (S.view === "leads" && $("#list")) drawList(); else if ($("#cnt")) nav(); }).catch(function () { /* next time */ });
}, 45000);
start();
})();
