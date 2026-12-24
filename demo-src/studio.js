/* Shared engine of the two-sided demos. A page defines: L (texts), S (state), VIEWS, ACT, CONF, then calls start(). */
// Phosphor icons (MIT), bold and fill weights.
var ICON = {
  "arrow-left": "M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z",
  "bell": "M225.29,165.93C216.61,151,212,129.57,212,104a84,84,0,0,0-168,0c0,25.58-4.59,47-13.27,61.93A20.08,20.08,0,0,0,30.66,186,19.77,19.77,0,0,0,48,196H84.18a44,44,0,0,0,87.64,0H208a19.77,19.77,0,0,0,17.31-10A20.08,20.08,0,0,0,225.29,165.93ZM128,212a20,20,0,0,1-19.6-16h39.2A20,20,0,0,1,128,212ZM54.66,172C63.51,154,68,131.14,68,104a60,60,0,0,1,120,0c0,27.13,4.48,50,13.33,68Z",
  "check": "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z",
  "lock-simple": "M208,76H180V56A52,52,0,0,0,76,56V76H48A20,20,0,0,0,28,96V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V96A20,20,0,0,0,208,76ZM100,56a28,28,0,0,1,56,0V76H100ZM204,204H52V100H204Z",
  "magnifying-glass": "M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z",
  "minus": "M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z",
  "paper-plane-right": "M240,127.89a16,16,0,0,1-8.18,14L63.9,237.9A16.15,16.15,0,0,1,56,240a16,16,0,0,1-15-21.33l27-79.95A4,4,0,0,1,71.72,136H144a8,8,0,0,0,8-8.53,8.19,8.19,0,0,0-8.26-7.47h-72a4,4,0,0,1-3.79-2.72l-27-79.94A16,16,0,0,1,63.84,18.07l168,95.89A16,16,0,0,1,240,127.89Z",
  "plus": "M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z",
  "star": "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z",
  "x": "M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"
};
var ic = function (n) { return '<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="' + ICON[n] + '"/></svg>'; };
var Q = new URLSearchParams(location.search);
var LANGS = ["ru", "kk", "en"];
var lang = (function () {
  var q = Q.get("lang");
  if (q) return LANGS.indexOf(q) >= 0 ? q : "en";
  var n = (navigator.language || "en").slice(0, 2);
  return LANGS.indexOf(n) >= 0 ? n : "en";
})();
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
var group = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : "\u00a0"); };
// Prices are kept in tenge (multiples of 250); the English version shows euros at a fixed 1:500, so sums always match.
var money = function (n) {
  if (lang !== "en") return group(n) + "\u00a0₸";
  var e = n / 500, w = Math.floor(e), c = Math.round((e - w) * 100);
  return "€" + group(w) + (c && e < 1000 ? "." + ("0" + c).slice(-2) : "");
};
var plural = function (n, a, b, c) { // ru: 1 заказ, 2 заказа, 5 заказов
  var m = n % 100, k = n % 10;
  return m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c;
};

var KIT = {
  ru: { sub: "Демо. Имена и цифры придуманы", cta: "Обсудить проект", h: "Представьте, что это ваш бизнес", p: "Впишите название. Дальше пройдите путь клиента и увидьте, что происходит у вас.", name: "Название", color: "Фирменный цвет", go: "Начать", value: "Выгода", look: "Посмотреть", talk: "Обсудить", cost: "Сколько стоит такая система", more: "Посмотрите ещё", result: "Дополнительная выручка в месяц", hours: "Освободится времени в месяц", h_: "ч", want: "Обсудить для", fine: "Это прикидка по цифрам на ползунках, а не обещание. Здесь выручка, а не прибыль. Точную картину считаем вместе, когда узнаем, как у вас всё устроено.", calc: "Сколько это даст вам", hint: "Здесь стоят цифры для примера. Подвиньте ползунки под свой бизнес.", payT: "Как оплатите?", ways: [["kaspi", "Kaspi"], ["card", "Картой"], ["cash", "Наличными"]], payN: "Это демо, деньги не списываются. Подключаем ту оплату, которой вы уже пользуетесь.", payW: "Оплата", done: "Вы прошли весь путь. Теперь посчитайте на своих цифрах" },
  kk: { sub: "Демо. Есімдер мен сандар ойдан алынған", cta: "Жобаны талқылау", h: "Бұл сіздің бизнесіңіз деп елестетіңіз", p: "Атауын жазыңыз. Содан кейін клиенттің жолынан өтіп, өзіңізде не болатынын көріңіз.", name: "Атауы", color: "Фирмалық түс", go: "Бастау", value: "Пайда", look: "Көру", talk: "Талқылау", cost: "Мұндай жүйе қанша тұрады", more: "Тағы көріңіз", result: "Айына қосымша түсім", hours: "Айына босайтын уақыт", h_: "сағ", want: "Талқылау:", fine: "Бұл жүгірткілердегі сандар бойынша шамамен есеп, уәде емес. Мұнда пайда емес, түсім көрсетілген. Нақты көріністі жұмысыңыз қалай жүретінін білгеннен кейін бірге есептейміз.", calc: "Бұл сізге қанша береді", hint: "Мұнда мысал сандар тұр. Жүгірткілерді өз бизнесіңізге қарай жылжытыңыз.", payT: "Қалай төлейсіз?", ways: [["kaspi", "Kaspi"], ["card", "Картамен"], ["cash", "Қолма-қол"]], payN: "Бұл демо, ақша алынбайды. Қазір қолданып жүрген төлеміңізді қосамыз.", payW: "Төлем", done: "Бүкіл жолдан өттіңіз. Енді өз сандарыңызбен есептеңіз" },
  en: { sub: "Demo. Names and figures are made up", cta: "Discuss a project", h: "Imagine this is your business", p: "Type its name. Then walk the customer's path and watch what happens on your side.", name: "Name", color: "Brand colour", go: "Start", value: "Value", look: "Show me", talk: "Discuss", cost: "What a system like this costs", more: "See also", result: "Extra revenue per month", hours: "Time freed up per month", h_: "h", want: "Discuss it for", fine: "This is a rough estimate from the figures on the sliders, not a promise. It shows revenue, not profit. We work out the exact picture together once we know how you work.", calc: "What it would bring you", hint: "These are example figures. Move the sliders to match your business.", payT: "How will you pay?", ways: [["card", "Card"], ["apay", "Apple Pay"], ["cash", "Cash"]], payN: "This is a demo, no money is taken. We connect the payment service you already use.", payW: "Payment", done: "You have walked the whole path. Now try your own figures" },
};
var k = function (x) { return KIT[lang][x]; };
var DEMOS = { restaurant: { ru: "Ресторан", kk: "Мейрамхана", en: "Restaurant" }, garage: { ru: "Запись", kk: "Жазылу", en: "Booking" }, botfactory: { ru: "Telegram", kk: "Telegram", en: "Telegram" } };
// The contact form and the visit statistics (/lead.js, see widget/): the demo works the same without them.
var trk = function (n, x) { if (window.MQ) window.MQ.track(n, x); };
var calcUsed = false;
window.MQ_CTX = function () {
  var x = CONF.extra ? CONF.extra() : "";
  if (calcUsed) x += (x ? ". " : "") + "Посчитал выгоду: " + $("#r0").textContent + " и " + $("#r1").textContent + " в месяц"; // read by the studio, always in Russian
  return { brand: bizName.trim(), extra: x };
};
var t = function (x) { var v = L[lang][x]; return v === undefined ? L.en[x] : v; };
var BRANDS = [["#1e5b4f", "#e6f0ed"], ["#2b4fd0", "#e9edfb"], ["#b3372b", "#fbeae8"], ["#9a5500", "#fbf0e1"], ["#1b1e22", "#e9ebed"]];

// Text typed by the visitor, by data-i name. Fields are never re-rendered while typing; clear one with INP.name = "".
var INP = {}, SHOW = null;
var ACT = {}, VIEWS = {}, CONF = {}, cache = {}, side = "client", doneTasks = {}, toastTimer, brand = 0, bizName = "";

function setBrand(i) { brand = i; document.documentElement.style.setProperty("--b", BRANDS[i][0]); document.documentElement.style.setProperty("--bt", BRANDS[i][1]); }
function biz() { return bizName.trim() || CONF.name(); }

function shell() {
  var url = "https://mirelli.eu/" + (lang === "en" ? "" : lang + "/") + "?utm_source=demo&amp;utm_medium=cta&amp;utm_campaign=" + CONF.id + "#contact";
  document.documentElement.lang = lang;
  document.title = CONF.title();
  $("#app").innerHTML =
    '<header class="top"><a class="by mirelli-by-top" href="https://mirelli.eu/' + (lang === "en" ? "" : lang + "/") + "?utm_source=demo&amp;utm_medium=badge&amp;utm_campaign=" + CONF.id + '">' +
    '<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(0 0) scale(1.0)"><rect width="64" height="64" rx="18" fill="#111418"/><path d="M17 46V29a7.5 7.5 0 0 1 15 0v17M32 29a7.5 7.5 0 0 1 15 0v17" fill="none" stroke="#F5F6F3" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="49.5" cy="14" r="4.2" fill="#2B63D9"/></g></svg>' +
    '<span>Mirelli Studio<small>' + k("sub") + "</small></span></a><span class=\"sp\"></span>" +
    '<div class="lng">' + LANGS.map(function (l) { return '<button data-a="lang" data-v="' + l + '" aria-pressed="' + (l === lang) + '">' + { ru: "RU", kk: "ҚАЗ", en: "EN" }[l] + "</button>"; }).join("") + "</div>" +
    '<a class="btn dark" href="' + url + '">' + k("cta") + "</a></header>" +
    '<ol class="tasks" id="tasks"></ol>' +
    '<main class="stage" id="stage"><section class="side" data-side="client"><h2 class="cap">' + t("capClient") + '</h2><div class="phone"><div class="scr" data-panel="client"></div></div></section>' +
    '<section class="side" data-side="desk"><h2 class="cap">' + t("capDesk") + '</h2><div class="desk" data-panel="desk"></div></section></main>' +
    '<section class="calc" id="calc"></section>' +
    '<nav class="mtabs" id="mtabs">' + [["client", t("tabClient")], ["desk", t("tabDesk")], ["calc", k("value")]].map(function (x) { return '<button data-a="side" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + '<a class="talk" href="' + url + '">' + k("talk") + "</a></nav>" +
    '<div class="toast" id="toast" role="status"><span></span><button data-a="toastgo">' + k("look") + "</button></div>" +
    '<div class="intro" id="intro" hidden></div>';
  cache = {};
  calc(url);
  paint();
  showSide(side);
}

function showSide(s) {
  side = s;
  $("#toast").classList.remove("on");
  $$("[data-side]").forEach(function (e) { e.classList.toggle("on", e.dataset.side === s); });
  $("#stage").classList.toggle("off", s === "calc");
  $("#calc").classList.toggle("on", s === "calc");
  $$("#mtabs button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.v === s)); if (b.dataset.v === s) b.classList.remove("dot"); });
  if (s === "desk") reveal();
}
// Something happened on the other side: a toast, and on phones a dot on that tab and a button that opens it.
// `tab` is the tab of the business screen to open there.
function tell(text, where, tab) {
  var el = $("#toast");
  el.firstChild.textContent = text;
  el.lastChild.dataset.v = where || "";
  el.lastChild.dataset.tab = tab || "";
  el.lastChild.style.display = where && where !== side ? "" : "none";
  el.classList.add("on");
  if (where && where !== side) { var b = $('#mtabs [data-v="' + where + '"]'); if (b) b.classList.add("dot"); }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove("on"); }, 5200);
}
function done(i) {
  if (doneTasks[i]) return;
  doneTasks[i] = 1;
  trk("demo_step", i + 1);
  if (CONF.tasks().every(function (_, j) { return doneTasks[j]; })) { trk("demo_done"); setTimeout(function () { tell(k("done"), "calc"); }, 900); }
}
function drawTasks() {
  var cur = -1, list = CONF.tasks();
  list.forEach(function (_, i) { if (cur < 0 && !doneTasks[i]) cur = i; });
  if (cur < 0) cur = list.length;
  return list.map(function (x, i) { return '<li class="' + (doneTasks[i] ? "ok" : "") + (i === cur ? " cur" : "") + '"><b>' + (doneTasks[i] ? ic("check") : i + 1) + "</b><span>" + x + "</span></li>"; }).join("");
}

function put(el, key, html) {
  if (cache[key] === html) return;
  cache[key] = html;
  var pos = {}, a = document.activeElement, f = a && el.contains(a) ? [a.dataset.a || a.dataset.i, a.dataset.v, a.selectionStart] : null;
  $$("[data-keep]", el).forEach(function (n) { pos[n.dataset.keep] = [n.scrollTop, n.scrollLeft]; });
  el.innerHTML = html;
  $$("[data-keep]", el).forEach(function (n) { var p = pos[n.dataset.keep]; if (p) { n.scrollTop = p[0]; n.scrollLeft = p[1]; } });
  $$("[data-end]", el).forEach(function (n) { n.scrollTop = n.scrollHeight; });
  fields(el);
  if (f && f[0]) {
    var n = $$("[data-a],[data-i]", el).filter(function (x) { return (x.dataset.a || x.dataset.i) === f[0] && x.dataset.v === f[1]; })[0];
    if (n) { n.focus({ preventScroll: true }); try { if (f[2] != null) n.setSelectionRange(f[2], f[2]); } catch (e) { /* not a text field */ } }
  }
}
function fields(el) { $$("[data-i]", el).forEach(function (n) { var v = INP[n.dataset.i]; if (v !== undefined && n.value !== v) n.value = v; }); }
// Scrolls a panel (never the page) so that the element is in view, once its side is visible.
function reveal() {
  var n = SHOW && $(SHOW), c = n && n.closest("[data-keep]");
  while (c && c.scrollHeight <= c.clientHeight + 1) c = c.parentElement.closest("[data-keep]");
  if (!c || !c.clientHeight) return;
  c.scrollTop += n.getBoundingClientRect().top - c.getBoundingClientRect().top - c.clientHeight / 3;
  SHOW = null;
}
function paint() {
  put($("#tasks"), "tasks", drawTasks());
  $$("[data-panel]").forEach(function (el) { put(el, el.dataset.panel, VIEWS[el.dataset.panel]()); fields(el); });
  reveal();
  tick();
}
var mmss = function (ms) { var s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
function tick() { $$("[data-t0]").forEach(function (n) { n.textContent = mmss(Date.now() - +n.dataset.t0); }); }

/* calculator: sliders the visitor sets, two results */
var calcVals = null;
function calc(url) {
  var c = CONF.calc();
  if (!calcVals) calcVals = c.rows.map(function (r) { return r.v; });
  $("#calc").innerHTML = '<div class="calc-in"><div><h2>' + k("calc") + '</h2><p class="hint">' + k("hint") + '</p><div class="rows">' + c.rows.map(function (r, i) {
    return '<div class="row"><label for="c' + i + '"><span>' + r.t + '</span><output class="num" id="o' + i + '"></output></label><input type="range" id="c' + i + '" data-c="' + i + '" min="' + r.min + '" max="' + r.max + '" step="' + r.step + '" value="' + calcVals[i] + '"></div>';
  }).join("") + '</div></div><div class="res"><p>' + (c.label || k("result")) + '</p><p class="big num" id="r0"></p><p>' + k("hours") + '</p><p class="mid num" id="r1"></p><a class="btn" id="wantbtn" href="' + url + '"></a><p class="cost"><b>' + k("cost") + '</b><span id="cost"></span></p><p class="fine">' + k("fine") + "</p></div></div>" +
    '<p class="more">' + k("more") + ":" + Object.keys(DEMOS).filter(function (d) { return d !== CONF.id; }).map(function (d) { return ' <a href="https://' + d + '.mirelli.eu/" data-go="' + d + '">' + DEMOS[d][lang] + "</a>"; }).join("") + "</p>";
  calcDraw();
}
function calcDraw() {
  var c = CONF.calc();
  c.rows.forEach(function (r, i) { $("#o" + i).textContent = r.f(calcVals[i]); });
  var r = c.sum(calcVals);
  $("#r0").textContent = money(Math.round(r[0] / 500) * 500);
  $("#r1").textContent = group(r[1]) + " " + k("h_");
  $("#cost").innerHTML = window.MQ ? window.MQ.price("", lang) : "";
  $(".cost").style.display = window.MQ ? "" : "none";
  // the other two demos open with the same name and colour
  $$("[data-go]").forEach(function (a) { a.href = "https://" + a.dataset.go + ".mirelli.eu/?lang=" + lang + "&brand=" + brand + (bizName.trim() ? "&name=" + encodeURIComponent(bizName.trim()) : ""); });
  $("#wantbtn").textContent = bizName.trim() ? k("want") + " " + (bizName.trim().length > 22 ? bizName.trim().slice(0, 21) + "…" : bizName.trim()) : k("cta");
}

function intro() {
  var el = $("#intro");
  el.hidden = false;
  el.innerHTML = '<div class="intro-in" role="dialog" aria-modal="true" aria-labelledby="ih"><h1 id="ih">' + (CONF.introTitle ? CONF.introTitle() : k("h")) + "</h1><p>" + k("p") + "</p>" +
    (CONF.kinds ? '<div class="kinds">' + CONF.kinds().map(function (x) { return '<button data-a="kind" data-v="' + x[0] + '" aria-pressed="' + (S.kind === x[0]) + '">' + x[1] + "</button>"; }).join("") + "</div>" : "") +
    '<div class="f"><label class="lab" for="iname">' + k("name") + '</label><input class="in" id="iname" data-i="bizname" data-enter="begin" maxlength="28" autocomplete="off" placeholder="' + esc(CONF.name()) + '" value="' + esc(bizName) + '"></div>' +
    '<p class="lab" style="color:inherit;margin:0 0 8px">' + k("color") + '</p><div class="sw">' + BRANDS.map(function (b, i) { return '<button data-a="brand" data-v="' + i + '" aria-pressed="' + (i === brand) + '" aria-label="' + k("color") + " " + (i + 1) + '" style="background:' + b[0] + '"></button>'; }).join("") + "</div>" +
    '<button class="btn w dark" data-a="begin">' + k("go") + '</button><p class="nt">' + k("sub") + "</p></div>";
}
function introOpen() { return !$("#intro").hidden; }

ACT.lang = function (v) { lang = v; shell(); if (introWas) intro(); };
ACT.side = function (v) { showSide(v); };
ACT.toastgo = function (v, el) { $("#toast").classList.remove("on"); if (el.dataset.tab) ACT.tab(el.dataset.tab); if (v) showSide(v); };
ACT.brand = function (v) { setBrand(+v); intro(); };
ACT.kind = function (v) { CONF.setKind(v); intro(); };
ACT.bizname = function (v) { bizName = v; calcDraw(); };
ACT.begin = function () { trk("demo_start", S.kind || ""); $("#intro").hidden = true; $("#intro").innerHTML = ""; if (CONF.begin) CONF.begin(); };
var introWas = false;

// Payment step: a button with data-a="askpay" data-v="<action>" shows payBox(); the chosen way then runs that action.
function payBox(m) {
  return '<div class="payb up"><p><span>' + k("payT") + '</span><b class="num">' + money(m) + '</b></p><div class="ways">' + k("ways").filter(function (w) { return w[0] !== "cash" || !CONF.noCash; }).map(function (w) { return '<button data-a="payby" data-v="' + w[0] + '">' + w[1] + "</button>"; }).join("") + "</div><small>" + k("payN") + "</small></div>";
}
var wayName = function (w) { var f = k("ways").filter(function (x) { return x[0] === w; })[0]; return f ? f[1] : w; };
ACT.askpay = function (v) { S.ask = v; };
ACT.payby = function (v) { var a = S.ask; S.ask = null; S.way = v; if (a) ACT[a](); };

function run(name, v, el) { if (!ACT[name]) return; if (name !== "payby") S.ask = null; introWas = introOpen(); ACT[name](v, el); paint(); }
document.addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest("[data-a]") : null;
  if (b && !b.disabled) run(b.dataset.a, b.dataset.v, b);
});
document.addEventListener("input", function (e) {
  var n = e.target;
  if (n.dataset.c !== undefined) { if (!calcUsed) { calcUsed = true; trk("calc"); } calcVals[+n.dataset.c] = +n.value; calcDraw(); return; }
  if (n.dataset.i) INP[n.dataset.i] = n.value;
  if (n.dataset.i && ACT[n.dataset.i]) run(n.dataset.i, n.value, n);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && e.target.dataset && e.target.dataset.enter && !e.shiftKey) { e.preventDefault(); run(e.target.dataset.enter, e.target.dataset.v, e.target); }
  if (e.key === "Escape" && introOpen()) run("begin");
});
document.addEventListener("mq", function () { calcDraw(); });
function start() {
  setBrand(Q.get("brand") ? Math.min(4, Math.max(0, +Q.get("brand") || 0)) : CONF.brand);
  bizName = (Q.get("name") || "").slice(0, 28);
  shell();
  if (!Q.get("skip")) intro();
  setInterval(tick, 1000);
}
