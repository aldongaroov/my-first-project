/* AKSESSUARI ELMIRA — тауар торы, санаттар, менеджерлер, тіл ауыстыру және  */
(function () {
  "use strict";
  var S = window.SHOP, lang = "kk";
  try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("ae-lang") || "kk"; } catch (e) {}
  if (lang !== "ru") lang = "kk";

  function wa(m, text) { return "https://wa.me/" + m.wa + "?text=" + encodeURIComponent(text); }
  function ask(name) {
    return lang === "ru"
      ? "Здравствуйте! Хочу узнать цену: «" + name + "» (сайт AKSESSUARI ELMIRA)."
      : "Сәлеметсіз бе! AKSESSUARI ELMIRA сайтынан «" + name + "» бағасын білгім келеді.";
  }
  function general() {
    return lang === "ru" ? "Здравствуйте! Хочу сделать заказ с сайта AKSESSUARI ELMIRA."
                         : "Сәлеметсіз бе! AKSESSUARI ELMIRA сайтынан тапсырыс бергім келеді.";
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

  function render() {
    var M = S.managers;
    document.getElementById("goods").innerHTML = S.goods.map(function (g, i) {
      var name = lang === "ru" ? g.ru : g.kk, m = M[i % M.length];
      return '<a class="tile ' + (g.wide ? "tile--wide span-6" : "tile--row span-4") + '" href="' + wa(m, ask(name)) + '" target="_blank" rel="noopener">' +
        '<div class="tile__media"><img src="' + g.img + '" alt="' + esc(g.altKk) + '" loading="lazy" data-source="library"></div>' +
        '<div class="tile__head"><h3>' + esc(name) + "</h3></div>" +
        '<p class="tile__ask">' + (lang === "ru" ? "Узнать цену" : "Бағасын білу") + arrow + "</p></a>";
    }).join("");

    document.getElementById("allList").innerHTML = S.all.map(function (c, i) {
      var name = lang === "ru" ? c[1] : c[0], m = M[i % M.length];
      return '<li><a class="link" href="' + wa(m, ask(name)) + '" target="_blank" rel="noopener">' + esc(name) + "</a></li>";
    }).join("");

    document.getElementById("managers").innerHTML = M.map(function (m, i) {
      return '<a class="manager span-4" href="' + wa(m, general()) + '" target="_blank" rel="noopener">' +
        '<span class="t-label">' + (i + 1) + (lang === "ru" ? "-й менеджер" : "-менеджер") + "</span>" +
        "<h3>" + esc(lang === "ru" ? m.ru : m.kk) + "</h3>" +
        '<span class="manager__phone">' + m.phone + "</span>" +
        '<span class="manager__go">' + esc(lang === "ru" ? m.ctaRu : m.ctaKk) + arrow + "</span></a>";
    }).join("");

    var cr = document.getElementById("credits"); if (cr) cr.textContent = S.credits;
  }

  /* Тіл: қазақша мәтін HTML-де, орысшасы data-ru ішінде */
  var KK = new Map();
  function applyLang(next) {
    lang = next === "ru" ? "ru" : "kk";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-ru]").forEach(function (el) {
      if (!KK.has(el)) KK.set(el, el.innerHTML);
      el.innerHTML = lang === "ru" ? el.getAttribute("data-ru") : KK.get(el);
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    try { localStorage.setItem("ae-lang", lang); } catch (e) {}
    render();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]"); if (b) applyLang(b.dataset.lang);
  });

  document.addEventListener("DOMContentLoaded", function () { applyLang(lang); });
})();
