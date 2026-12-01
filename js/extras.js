/*
 * QR Menu: "My Picks".
 * Lets a guest tap a heart on any dish to build a personal shortlist, shows a running
 * total, and lists the picks in a sheet they can show the waiter. Purely a convenience:
 * nothing is sent anywhere. Reads the dish name/price from the rendered cards, so it
 * works with any menu.json. Saved in this phone's browser only (localStorage, optional).
 */
(function (window, document) {
  "use strict";

  var KEY = "qrmenu-picks:" + window.location.pathname;
  var picks = load();
  var cards = {};

  function load() {
    try { var v = JSON.parse(window.localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function save() { try { window.localStorage.setItem(KEY, JSON.stringify(picks)); } catch (e) { /* private mode */ } }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3 5 6.4 5c2 0 3.6 1.1 5.6 3.2C14 6.1 15.6 5 17.6 5 21 5 23 8.3 21.5 11.8 19.500 16.400 12 21 12 21z"/></svg>';

  function money(n) { return "₹" + Number(n).toLocaleString("en-IN"); }
  function info(card) {
    var open = card.querySelector(".card__open");
    var priceEl = card.querySelector(".price");
    var price = priceEl ? Number(priceEl.textContent.replace(/[^0-9.]/g, "")) : NaN;
    var sub = card.closest(".subcat");
    var cat = card.closest(".category");
    return {
      id: card.getAttribute("data-id"),
      name: open ? open.textContent : "",
      price: isFinite(price) ? price : null,
      where: (sub ? sub.querySelector(".subcat__title span").textContent + " · " : "") + (cat ? cat.querySelector(".category__title").textContent : "")
    };
  }

  /* ---------- UI shell ---------- */
  var bar = el("button", "picksbar");
  bar.type = "button";
  bar.innerHTML = HEART;
  var barText = el("span");
  var barTotal = el("span", "picksbar__total");
  bar.appendChild(barText); bar.appendChild(barTotal);

  var dlg = el("dialog", "picks");
  dlg.setAttribute("aria-label", "My picks");
  dlg.innerHTML = '<div class="picks__panel"><div class="picks__head"><h2>My Picks</h2><button type="button" class="picks__close" aria-label="Close">✕</button></div>' +
    '<p class="picks__hint">Your shortlist, saved on this phone. Show it to the waiter when you order.</p>' +
    '<ul class="picks__list"></ul><div class="picks__foot"><div class="picks__total"></div><button type="button" class="picks__clear">Clear all</button></div></div>';
  var list = dlg.querySelector(".picks__list");
  var totalBox = dlg.querySelector(".picks__total");

  function totalOf() {
    return picks.reduce(function (s, id) { var c = cards[id]; var i = c && info(c); return s + (i && i.price ? i.price : 0); }, 0);
  }

  function renderSheet() {
    list.textContent = "";
    if (!picks.length) { var e = el("li", "picks__empty", "No picks yet. Tap the heart on a dish to save it here."); list.appendChild(e); }
    picks.forEach(function (id) {
      var c = cards[id]; if (!c) return;
      var i = info(c);
      var li = el("li");
      var nm = el("span", "picks__name", i.name); nm.appendChild(el("small", null, i.where));
      var rm = el("button", "picks__rm", "✕"); rm.type = "button"; rm.setAttribute("aria-label", "Remove " + i.name);
      rm.addEventListener("click", function () { toggle(id); });
      li.appendChild(nm); li.appendChild(el("span", "picks__price", i.price === null ? "" : money(i.price))); li.appendChild(rm);
      list.appendChild(li);
    });
    totalBox.textContent = "";
    totalBox.appendChild(document.createTextNode("Total " + money(totalOf())));
    totalBox.appendChild(el("small", null, "Menu prices; the bill may differ."));
  }

  function refresh() {
    Object.keys(cards).forEach(function (id) {
      var on = picks.indexOf(id) !== -1;
      cards[id].classList.toggle("is-picked", on);
      var b = cards[id].querySelector(".pick");
      if (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.setAttribute("aria-label", (on ? "Remove from my picks: " : "Save to my picks: ") + info(cards[id]).name); }
    });
    var n = picks.length;
    barText.textContent = n + (n === 1 ? " pick" : " picks");
    barTotal.textContent = "· " + money(totalOf());
    bar.classList.toggle("is-visible", n > 0);
    document.body.classList.toggle("has-picks", n > 0);
    if (dlg.open) { renderSheet(); if (!n) dlg.close(); }
  }

  function toggle(id) {
    var i = picks.indexOf(id);
    if (i === -1) picks.push(id); else picks.splice(i, 1);
    save(); refresh();
  }

  function attach() {
    var found = document.querySelectorAll("#menu-sections .card[data-id]");
    if (!found.length) return false;
    Array.prototype.forEach.call(found, function (card) {
      var id = card.getAttribute("data-id");
      cards[id] = card;
      var b = el("button", "pick"); b.type = "button"; b.innerHTML = HEART;
      b.addEventListener("click", function (e) { e.stopPropagation(); toggle(id); });
      card.appendChild(b);
    });
    picks = picks.filter(function (id) { return cards[id]; }); // drop dishes removed from the menu
    document.body.appendChild(bar); document.body.appendChild(dlg);
    bar.addEventListener("click", function () { renderSheet(); if (dlg.showModal) dlg.showModal(); });
    dlg.querySelector(".picks__close").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".picks__clear").addEventListener("click", function () { picks = []; save(); refresh(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    refresh();
    return true;
  }

  function start() {
    if (attach()) return;
    var root = document.getElementById("menu-sections");
    if (!root) return;
    var mo = new MutationObserver(function () { if (attach()) mo.disconnect(); });
    mo.observe(root, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})(window, document);
