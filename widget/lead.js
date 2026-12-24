/* Mirelli Studio: the contact form and the visit statistics, one file for the site and for every demo.
   ES5 on purpose: it has to work on an old iPhone. Built by tools/build-widget.mjs into public/lead.js.
   - every link to "#contact" and every [data-lead] opens the form right where the visitor is;
   - MQ.mount(element) puts the same form into the page (the contact section on the home page);
   - MQ.track(name, detail), MQ.price(need, lang) and window.MQ_CTX = { brand, extra, need } (or a function that returns it) are for the demos.
   Statistics: no cookies, nothing is stored in the browser. The server keeps no addresses (see the privacy page). */
(function (w, d) {
  "use strict";
  if (w.MQ) return;
  var TEXT = /*@text*/{}, PRICE = /*@price*/{}, CONTACT = /*@contact*/{}, ICON = /*@icons*/{}, CSS = /*@css*/"";
  var LANGS = Object.keys(TEXT), host = location.hostname, demo = "";
  var m = /^([a-z0-9-]+)\.mirelli\.eu$/.exec(host);
  if (m && m[1] !== "www") demo = m[1];
  else if (d.currentScript && d.currentScript.getAttribute("data-demo")) demo = d.currentScript.getAttribute("data-demo");
  var NEED_OF = { restaurant: "booking", garage: "booking", clinic: "booking", spaces: "booking", rentoworld: "booking", botfactory: "bot", dizeltrade: "system", storage: "system", caspianflow: "system", hr: "system", zakupki: "system", shipter: "system", tradinglearn: "system" };

  function query(k) { var r = new RegExp("[?&]" + k + "=([^&#]*)").exec(location.search); return r ? decodeURIComponent(r[1].replace(/\+/g, " ")) : ""; }
  function langNow() {
    // Demos in English only still greet the visitor in the language of the page they came from (?lang=).
    var q = query("lang"), h = (d.documentElement.lang || "en").slice(0, 2);
    if (demo && LANGS.indexOf(q) >= 0 && (h === "en" || LANGS.indexOf(h) < 0)) return q;
    return LANGS.indexOf(h) >= 0 ? h : "en";
  }
  var T = function () { return TEXT[langNow()]; };
  var home = function () { var l = langNow(); return (demo ? "https://mirelli.eu" : "") + (l === "en" ? "/" : "/" + l + "/"); };
  var esc = function (x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var ic = function (n) { return '<svg viewBox="0 0 256 256" aria-hidden="true"><path d="' + ICON[n] + '"/></svg>'; };
  var MARK = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="#1d2228"/><path d="M17 46V29a7.5 7.5 0 0 1 15 0v17M32 29a7.5 7.5 0 0 1 15 0v17" fill="none" stroke="#F5F6F3" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="49.5" cy="14" r="4.2" fill="#2B63D9"/></svg>';
  function on(el, ev, fn, o) { el.addEventListener(ev, fn, o || false); }

  /* ── statistics ── */
  var quiet = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || navigator.webdriver === true && !w.MQ_TEST || !/^https:$/.test(location.protocol) && !w.MQ_TEST;
  var queue = [], sec = 0, lastMove = Date.now(), flushTimer = 0;
  function zone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } }
  function ref() { var r = /^https?:\/\/([^/:]+)/.exec(query("from") ? "https://" + query("from") : d.referrer || ""); // ?from= is set by the language redirect on "/"
    return r && !/(^|\.)mirelli\.eu$/.test(r[1]) ? r[1] : ""; }
  function flush() {
    clearTimeout(flushTimer); flushTimer = 0;
    if (sec) { queue.push(["time", sec]); sec = 0; }
    if (quiet || !queue.length) { queue = []; return; }
    var body = JSON.stringify({ p: location.pathname, l: langNow(), z: zone(), r: ref(), u: query("utm_source"), ev: queue.splice(0, 20) });
    try { if (navigator.sendBeacon && navigator.sendBeacon("/api/e", body)) return; } catch (e) { /* older browsers */ }
    try { var x = new XMLHttpRequest(); x.open("POST", "/api/e", true); x.send(body); } catch (e) { /* statistics never get in the way */ }
  }
  function track(name, detail) { queue.push(detail ? [name, String(detail).slice(0, 60)] : [name]); if (!flushTimer) flushTimer = setTimeout(flush, 1200); }
  ["pointermove", "touchstart", "keydown", "wheel"].forEach(function (e) { on(d, e, function () { lastMove = Date.now(); }, { passive: true }); });
  // Only seconds with the page on screen and someone using it are counted.
  setInterval(function () { if (!d.hidden && Date.now() - lastMove < 45000) { sec++; if (sec >= 20) flush(); } }, 1000);
  on(d, "visibilitychange", function () { if (d.hidden) flush(); });
  on(w, "pagehide", flush);
  on(w, "pageshow", function (e) { if (e.persisted) track("view"); });

  /* ── words for WhatsApp and Telegram ── */
  function context() { var c = {}; try { var x = w.MQ_CTX; c = (typeof x === "function" ? x() : x) || {}; } catch (e) { /* the demo's own data is optional */ } return c; }
  function waLink(need, brand) {
    var t = T(), s = t.hi + (need && need !== "unsure" ? " " + t.hiNeed.replace("{x}", t.needs[need]) : "") + (brand ? " " + t.hiBrand.replace("{x}", brand) : "");
    return "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(s);
  }
  function tgLink(id) { return CONTACT.telegramBot + "?start=" + langNow() + (id ? "_L" + id : demo ? "_" + demo : ""); }
  function direct(need, brand, id) {
    return '<div class="mq-direct">' + (CONTACT.whatsapp ? '<a class="mq-b mq-wa" data-t="wa" target="_blank" rel="noopener" href="' + esc(waLink(need, brand)) + '">' + ic("whatsapp") + "WhatsApp</a>" : "") +
      '<a class="mq-b ' + (CONTACT.whatsapp ? "mq-tg" : "mq-wa") + '" data-t="tg" target="_blank" rel="noopener" href="' + esc(tgLink(id)) + '">' + ic("telegram") + "Telegram</a></div>";
  }
  function price(need, l) {
    l = l || langNow();
    var t = TEXT[l], p = PRICE[need];
    if (!p) return esc(t.unsure);
    var cis = l === "ru" || l === "kk", v = cis ? p.KZT : p.EUR;
    var g = function (n) { var s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, l === "en" ? "," : l === "de" ? "." : "\u00a0"); return cis ? s : l === "en" ? "€" + s : s + "\u00a0€"; };
    var range = cis ? g(v[0]) + " - " + g(v[1]) + "\u00a0₸" : g(v[0]) + " - " + g(v[1]);
    return esc(t.est).replace("{price}", "<b>" + range + "</b>").replace("{time}", "<b>" + esc(p.time[l]) + "</b>");
  }

  /* ── the form ── */
  var uid = 0, WAYS = ["whatsapp", "telegram", "phone", "email"];
  function form(box, opt) {
    var id = "mq" + ++uid, t = T(), c = context(), opened = Date.now(), used = false;
    var st = { need: opt.need || c.need || NEED_OF[demo] || "", how: "whatsapp" };
    box.innerHTML = "<form novalidate>" +
      '<p class="mq-l" id="' + id + 'n">' + esc(t.need) + '</p><div class="mq-ch" role="group" aria-labelledby="' + id + 'n">' + Object.keys(t.needs).map(function (k) { return '<button type="button" class="mq-c" data-need="' + k + '">' + esc(t.needs[k]) + "</button>"; }).join("") + "</div>" +
      '<p class="mq-est" aria-live="polite"></p>' +
      '<p class="mq-l" id="' + id + 'w">' + esc(t.way) + '</p><div class="mq-ch mq-ways" role="group" aria-labelledby="' + id + 'w">' + WAYS.map(function (k) { return '<button type="button" class="mq-c" data-way="' + k + '">' + esc(t.ways[k]) + "</button>"; }).join("") + "</div>" +
      '<label class="mq-l" for="' + id + 'c"></label><input class="mq-in" id="' + id + 'c" aria-describedby="' + id + 'e"><p class="mq-err" id="' + id + 'e" role="alert"></p>' +
      '<label class="mq-l" for="' + id + 'a">' + esc(t.name) + ' <i>(' + esc(t.opt) + ')</i></label><input class="mq-in" id="' + id + 'a" name="name" autocomplete="name" maxlength="80">' +
      '<label class="mq-l" for="' + id + 'm">' + esc(t.msg) + ' <i>(' + esc(t.opt) + ')</i></label><textarea class="mq-in" id="' + id + 'm" rows="2" maxlength="2500"></textarea>' +
      '<p class="mq-hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></p>' +
      '<button class="mq-b mq-go">' + esc(t.send) + '</button><p class="mq-err mq-f" role="alert"></p>' +
      '<p class="mq-fine">' + esc(t.fine) + ' <a href="' + home() + 'privacy/">' + esc(t.policy) + "</a></p></form>";
    var f = box.firstChild, $ = function (s) { return f.querySelector(s); }, inp = $("#" + id + "c"), err = $("#" + id + "e"), fail = $(".mq-f"), go = $(".mq-go");
    function paint() {
      [].forEach.call(f.querySelectorAll("[data-need]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-need") === st.need)); });
      [].forEach.call(f.querySelectorAll("[data-way]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-way") === st.how)); });
      var e = $(".mq-est"); e.innerHTML = st.need ? price(st.need) : ""; e.style.display = st.need ? "" : "none";
      f.querySelector('label[for="' + id + 'c"]').textContent = t.lab[st.how];
      inp.type = st.how === "email" ? "email" : st.how === "telegram" ? "text" : "tel";
      inp.setAttribute("autocomplete", st.how === "email" ? "email" : st.how === "telegram" ? "off" : "tel");
      inp.setAttribute("autocapitalize", "off");
      inp.placeholder = st.how === "email" ? "name@mail.com" : st.how === "telegram" ? "@name" : t.ph;
    }
    function touch() { if (!used) { used = true; if (!opt.dialog) { opened = Date.now(); track("form_open", "page"); } } }
    function bad(text) { err.textContent = text; inp.setAttribute("aria-invalid", text ? "true" : "false"); }
    function good(v) {
      var n = v.replace(/\D/g, "").length;
      if (st.how === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      var phone = n >= 9 && n <= 15 && !/[a-zа-я@]/i.test(v);
      return phone || st.how === "telegram" && /^(https?:\/\/)?(t\.me\/)?@?[a-z][a-z0-9_]{3,31}\/?$/i.test(v);
    }
    on(f, "focusin", touch);
    on(inp, "input", function () { bad(""); });
    on(f, "click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-need],[data-way]") : null;
      if (!b) return;
      touch();
      if (b.getAttribute("data-need")) { var n = b.getAttribute("data-need"); st.need = st.need === n ? "" : n; if (opt.onNeed) opt.onNeed(st.need); }
      else { st.how = b.getAttribute("data-way"); bad(""); }
      paint();
    });
    on(f, "submit", function (e) {
      e.preventDefault();
      var v = inp.value.trim(), now = context();
      fail.textContent = "";
      if (!good(v)) { bad(t.bad[st.how]); inp.focus(); return; }
      go.disabled = true; go.textContent = t.sending;
      flush();
      var x = new XMLHttpRequest();
      x.open("POST", "/api/lead", true);
      x.setRequestHeader("content-type", "application/json");
      x.timeout = 20000;
      x.onload = function () { if (x.status === 200) { var r = {}; try { r = JSON.parse(x.responseText); } catch (e2) { /* the request is in, only the id is missing */ } track("form_send", st.how); sent(v, r.id || "", now.brand); } else if (x.status === 400) { bad(t.bad[st.how]); inp.focus(); again(); } else no(x.status === 429 ? t.rate : t.fail); };
      x.onerror = x.ontimeout = function () { no(t.fail); };
      x.send(JSON.stringify({ how: st.how, contact: v, name: $("#" + id + "a").value, need: st.need, msg: $("#" + id + "m").value, brand: now.brand || "", extra: now.extra || "", demo: demo, page: location.pathname, lang: langNow(), z: zone(), r: ref(), u: query("utm_source"), website: $("[name=website]").value, took: Date.now() - opened }));
    });
    function again() { go.disabled = false; go.textContent = t.send; }
    function no(text) {
      again(); track("form_fail");
      fail.innerHTML = esc(text) + direct(st.need, context().brand, "");
    }
    function sent(v, lead, brand) {
      box.className += " mq-done";
      box.innerHTML = '<div role="status"><h2 tabindex="-1">' + esc(t.ok) + '</h2><p class="mq-big">' + esc(t.okText[st.how]).replace("{c}", "<b>" + esc(v).replace(/ (?=\d)/g, "\u00a0") + "</b>") + '</p><p class="mq-sub">' + esc(t.now) + "</p>" + direct(st.need, brand, lead) + "</div>";
      box.querySelector("h2").focus();
      if (opt.onSent) opt.onSent();
    }
    paint();
  }

  /* ── the window ── */
  var ov = null, back = null;
  function close() {
    if (!ov) return;
    d.body.removeChild(ov); ov = null;
    d.documentElement.classList.remove("mq-lock");
    if (back && back.focus) back.focus();
  }
  function open(o) {
    if (ov) return;
    o = o || {};
    var t = T(), c = context();
    back = d.activeElement;
    ov = d.createElement("div");
    ov.className = "mq mq-ov";
    ov.innerHTML = '<div class="mq-dlg" role="dialog" aria-modal="true" aria-labelledby="mqh"><div class="mq-head"><h2 id="mqh" tabindex="-1">' + esc(t.cta) + '</h2><p class="mq-sub">' + esc(t.sub) + '</p><div class="mq-d"></div><h3>' + esc(t.or) + '</h3></div><div class="mq-fm"></div>' +
      '<p class="mq-mail">' + esc(t.mail) + ' <a data-t="mail" href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a></p><button type="button" class="mq-x" aria-label="' + esc(t.close) + '">' + ic("x") + "</button></div>";
    var box = ov.querySelector(".mq-d"), put = function (n) { box.innerHTML = direct(n, c.brand, ""); };
    form(ov.querySelector(".mq-fm"), { dialog: true, need: o.need, onNeed: put, onSent: function () { ov.querySelector(".mq-head").style.display = "none"; ov.querySelector(".mq-mail").style.display = "none"; ov.scrollTop = 0; } });
    put(o.need || c.need || NEED_OF[demo] || "");
    on(ov, "click", function (e) { if (e.target === ov || e.target.closest && e.target.closest(".mq-x")) close(); });
    on(ov, "keydown", function (e) {
      if (e.key === "Escape" || e.key === "Esc") { e.stopPropagation(); close(); return; }
      if (e.key !== "Tab") return;
      var all = [].filter.call(ov.querySelectorAll("a[href],button,input,textarea"), function (n) { return n.offsetParent && n.tabIndex >= 0 && !n.disabled; });
      var first = all[0], last = all[all.length - 1];
      if (e.shiftKey && (d.activeElement === first || d.activeElement.tabIndex < 0)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    d.body.appendChild(ov);
    d.documentElement.classList.add("mq-lock");
    ov.querySelector("h2").focus();
    track("form_open", o.from || "");
  }

  /* ── links ── */
  on(d, "click", function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey) return;
    var a = e.target.closest ? e.target.closest("a[href],[data-lead]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "", t = a.getAttribute("data-t");
    if (a.hasAttribute("data-lead") || /#contact$/.test(h)) { e.preventDefault(); e.stopPropagation(); open({ need: a.getAttribute("data-need") || "", from: a.getAttribute("data-from") || "" }); return; }
    if (t) track(t);
    else if (/^https:\/\/wa\.me\//.test(h)) track("wa");
    else if (/^https:\/\/t\.me\//.test(h)) track("tg");
    else if (/^mailto:/.test(h)) track("mail");
    else if (/^tel:/.test(h)) track("call");
    else { var x = /^https:\/\/([a-z0-9-]+)\.mirelli\.eu/.exec(h); if (x && !demo) track("demo_open", x[1]); }
  }, true);

  /* ── the button that stays on screen once the first screen is left behind (site only) ── */
  function fab() {
    if (demo || !w.IntersectionObserver || d.querySelector("[data-nofab]")) return;
    var b = d.createElement("div"), seen = {}, n = 0;
    b.className = "mq mq-fab";
    b.innerHTML = '<a class="mq-b mq-go" style="margin:0" href="' + home() + '#contact" data-from="fab">' + esc(T().cta) + "</a>";
    d.body.appendChild(b);
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (x) { seen[x.target.getAttribute("data-mqs")] = x.isIntersecting; });
      var any = false; for (var k in seen) if (seen[k]) any = true;
      b.classList.toggle("on", !any);
    });
    [].forEach.call(d.querySelectorAll(".hero .cta, h1, #contact, .foot, .doc-foot, .case-cta, .pr-cta"), function (el) { el.setAttribute("data-mqs", String(++n)); io.observe(el); });
  }
  /* ── the studio's line on top of the older demos ── */
  function bar() {
    var el = d.querySelector("[data-mq-bar]");
    if (!el) return;
    el.className = "mq-bar mq";
    el.innerHTML = '<a class="mq-by" href="' + home() + "?utm_source=demo&utm_medium=badge&utm_campaign=" + demo + '">' + MARK + "<span>Mirelli Studio<small>" + esc(T().bar).replace(/\. (.+)$/, "<i>. $1</i>") + '</small></span></a><span class="mq-sp"></span><a class="mq-b mq-go" style="margin-top:0" href="' + home() + '#contact" data-from="bar">' + esc(T().cta) + "</a>";
  }

  w.MQ = { open: open, close: close, track: track, price: function (n, l) { return price(n || NEED_OF[demo], l); }, mount: function (el) { el.className += " mq"; form(el, {}); } };
  var css = d.createElement("style"); css.textContent = CSS; d.head.appendChild(css);
  function ready() {
    track("view");
    bar(); fab();
    if (location.hash === "#contact") open({ from: "link" });
    var ev; try { ev = new Event("mq"); } catch (e) { ev = d.createEvent("Event"); ev.initEvent("mq", true, true); }
    d.dispatchEvent(ev);
  }
  if (d.readyState === "loading") on(d, "DOMContentLoaded", ready); else ready();
})(window, document);
