/* =========================================================
   AKSESSUARI ELMIRA — негізгі логика
   ========================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var C = window.CATEGORIES, M = window.MANAGERS;

  /* ---------- Тіл ---------- */
  var KK = {}, lang = "kk";
  function collectKK() {
    $$("[data-i18n]").forEach(function (el) { var k = el.dataset.i18n; if (!(k in KK)) KK[k] = el.innerHTML; });
    KK.title = document.title;
    KK.desc = $('meta[name="description"]').content;
    Object.assign(KK, window.I18N_KK_EXTRA);
  }
  function t(k) { var d = lang === "ru" ? window.I18N_RU : KK; return d[k] != null ? d[k] : (KK[k] || k); }
  function L(o) { return o[lang] || o.kk; }
  function nm(c) { return lang === "ru" ? c.ru : c.kk; }
  function ds(c) { return lang === "ru" ? c.dru : c.dkk; }
  function grp(c) { return L(window.GROUPS.filter(function (g) { return g.id === c.group; })[0]); }
  function byId(id) { return C.filter(function (c) { return c.id === id; })[0]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }

  function applyLang(next) {
    lang = next === "ru" ? "ru" : "kk";
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    document.title = t("title");
    $('meta[name="description"]').content = t("desc");
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    try { localStorage.setItem("ae-lang", lang); } catch (e) {}
    render();
  }

  /* ---------- WhatsApp ---------- */
  function wa(m, text) { return "https://wa.me/" + m.wa + "?text=" + encodeURIComponent(text); }
  function msg(kind, cat) {
    if (kind === "category" && cat) return t("msg.category").replace("{cat}", nm(cat));
    if (kind === "retail") return t("msg.retail");
    if (kind === "wholesale") return t("msg.wholesale");
    return t("msg.general");
  }
  function pickList(text) {
    return M.map(function (m) {
      return '<a class="pick" href="' + wa(m, text) + '" target="_blank" rel="noopener">' +
        '<span class="pick__ava">' + L(m.name).charAt(0) + '</span><span class="pick__txt"><b>' + L(m.cta) + "</b><small>" + m.phone + "</small></span>" +
        '<span class="pick__wa">' + window.icon("whatsapp") + "</span></a>";
    }).join("");
  }

  /* ---------- Сурет (жүктелмесе — белгіше көрінеді) ---------- */
  function media(c, cls, w) {
    var src = c.image ? c.image.replace(/w=\d+/, "w=" + (w || 720)) : "";
    return '<div class="' + cls + '"><span class="media__ico">' + window.icon(c.icon) + "</span>" +
      (src ? '<img src="' + esc(src) + '" alt="' + esc(nm(c)) + '" loading="lazy" decoding="async" onerror="this.remove()">' : "") + "</div>";
  }

  /* ---------- Бөлімдер ---------- */
  var group = "all", query = "";

  function renderMosaic() {
    $("#mosaic").innerHTML = window.HERO.map(function (id, i) {
      var c = byId(id);
      return '<button type="button" class="tile tile--' + i + '" data-product="' + c.id + '">' + media(c, "media", i === 0 ? 900 : 600) +
        '<span class="tile__label">' + nm(c) + window.icon("arrow") + "</span></button>";
    }).join("") + '<div class="mosaic__badge"><b>18</b><span>' + (lang === "ru" ? "категорий" : "санат") + "</span></div>";
  }

  function renderStories() {
    $("#stories").innerHTML = C.map(function (c) {
      return '<button type="button" class="story" data-product="' + c.id + '">' + media(c, "story__ring media", 240) + "<span>" + nm(c) + "</span></button>";
    }).join("");
  }

  function renderChips() {
    $("#chips").innerHTML = window.GROUPS.map(function (g) {
      var n = g.id === "all" ? C.length : C.filter(function (c) { return c.group === g.id; }).length;
      return '<button type="button" role="tab" class="chip" data-group="' + g.id + '" aria-selected="' + (g.id === group) + '">' + L(g) + "<span>" + n + "</span></button>";
    }).join("");
  }

  function visible(c) {
    if (group !== "all" && c.group !== group) return false;
    if (!query) return true;
    var hay = (c.kk + " " + c.ru + " " + c.dkk + " " + c.dru).toLowerCase();
    return hay.indexOf(query) !== -1;
  }

  function renderGrid() {
    var waI = window.icon("whatsapp"), shown = 0;
    $("#grid").innerHTML = C.map(function (c) {
      var v = visible(c); if (v) shown++;
      return '<article class="card' + (v ? "" : " is-hidden") + '" id="cat-' + c.id + '">' +
        '<button type="button" class="card__img" data-product="' + c.id + '" aria-label="' + esc(nm(c)) + '">' + media(c, "media", 720) +
          (c.hit ? '<span class="badge">' + t("cat.hit") + "</span>" : "") + '<span class="card__group">' + grp(c) + "</span></button>" +
        '<div class="card__body"><h3>' + nm(c) + "</h3><p>" + ds(c) + "</p>" +
          '<div class="card__actions"><button type="button" class="btn btn--wa btn--sm" data-price="' + c.id + '">' + waI + "<span>" + t("cat.price") + "</span></button>" +
          '<button type="button" class="link-btn" data-product="' + c.id + '">' + t("cat.more") + "</button></div>" +
        "</div></article>";
    }).join("");
    $("#empty").hidden = shown > 0;
  }

  function filter() {
    var shown = 0;
    C.forEach(function (c) { var v = visible(c); if (v) shown++; document.getElementById("cat-" + c.id).classList.toggle("is-hidden", !v); });
    $("#empty").hidden = shown > 0;
  }

  function renderManagers() {
    var text = msg("general");
    $("#managers").innerHTML = M.map(function (m, i) {
      return '<a class="manager" href="' + wa(m, text) + '" target="_blank" rel="noopener"><span class="manager__ava">' + L(m.name).charAt(0) + "</span>" +
        '<span class="manager__info"><small>' + (i + 1) + ' · WhatsApp</small><b>' + L(m.name) + "</b><span>" + m.phone + "</span></span>" +
        '<span class="manager__cta">' + window.icon("whatsapp") + "<span>" + L(m.cta) + "</span></span></a>";
    }).join("");
    $("#phones").innerHTML = M.map(function (m) {
      return '<a class="phone-row" href="' + wa(m, text) + '" target="_blank" rel="noopener"><span class="phone-row__ico">' + window.icon("whatsapp") + "</span>" +
        "<span><b>" + L(m.name) + "</b><small>" + m.phone + '</small></span><span class="phone-row__go"><span>' + L(m.cta) + "</span>" + window.icon("arrow") + "</span></a>";
    }).join("");
    $("#footerPhones").innerHTML = M.map(function (m) {
      return '<li><a href="' + wa(m, text) + '" target="_blank" rel="noopener">' + window.icon("whatsapp", "ico ico--xs") + L(m.name) + " — " + m.phone + "</a></li>";
    }).join("");
    $("#footerCats").innerHTML = C.slice(0, 8).map(function (c) { return '<li><a href="#cat-' + c.id + '" data-goto="' + c.id + '">' + nm(c) + "</a></li>"; }).join("") +
      '<li><a href="#catalog">' + t("ft.all") + "</a></li>";
  }

  function render() {
    renderMosaic(); renderStories(); renderChips(); renderGrid(); renderManagers();
    $("#wsPhoto").src = byId("phone").image.replace(/w=\d+/, "w=900");
    if (modal.cur) modal.cur.render();
  }

  /* ---------- Терезелер ---------- */
  var modal = { cur: null, last: null };
  function openModal(obj) {
    if (modal.cur) closeModal(true);
    modal.last = document.activeElement; modal.cur = obj;
    obj.render(); obj.el.hidden = false;
    requestAnimationFrame(function () { obj.el.classList.add("is-open"); });
    document.body.classList.add("no-scroll");
    setTimeout(function () { var f = $(".pick", obj.el); if (f) f.focus(); }, 80);
  }
  function closeModal(quick) {
    var o = modal.cur; if (!o) return;
    o.el.classList.remove("is-open"); modal.cur = null;
    document.body.classList.remove("no-scroll");
    if (quick) o.el.hidden = true; else setTimeout(function () { o.el.hidden = true; }, 220);
    if (!quick && modal.last) modal.last.focus();
  }

  var picker = { el: null, kind: "general", cat: null, render: function () {
    var ctx = $("#pickerContext"), label = this.cat ? nm(this.cat) : this.kind === "wholesale" ? t("pk.ws") : this.kind === "retail" ? t("pk.retail") : "";
    ctx.hidden = !label; ctx.innerHTML = "<span>" + t("pk.about") + "</span> " + label;
    $("#pickerList").innerHTML = pickList(msg(this.kind, this.cat));
  } };

  var product = { el: null, cat: null, render: function () {
    var c = this.cat, img = $("#pImg");
    img.hidden = false; img.onerror = function () { this.hidden = true; };
    img.src = c.image ? c.image.replace(/w=\d+/, "w=1000") : ""; img.alt = nm(c);
    $("#pGroup").textContent = grp(c);
    $("#pTitle").textContent = nm(c);
    $("#pDesc").textContent = ds(c);
    $("#pList").innerHTML = pickList(msg("category", c));
    var holder = $(".product__img"), ico = holder.querySelector(".media__ico");
    if (!ico) { ico = document.createElement("span"); ico.className = "media__ico"; holder.prepend(ico); }
    ico.innerHTML = window.icon(c.icon);
  } };

  /* ---------- Оқиғалар ---------- */
  function bind() {
    document.addEventListener("click", function (e) {
      var el;
      if ((el = e.target.closest("[data-open-picker]"))) { e.preventDefault(); closeMenu(); picker.kind = el.dataset.msg || "general"; picker.cat = null; openModal(picker); return; }
      if ((el = e.target.closest("[data-price]"))) { picker.kind = "category"; picker.cat = byId(el.dataset.price); openModal(picker); return; }
      if ((el = e.target.closest("[data-product]"))) { product.cat = byId(el.dataset.product); openModal(product); return; }
      if ((el = e.target.closest(".chip"))) { group = el.dataset.group; $$(".chip").forEach(function (c) { c.setAttribute("aria-selected", String(c === el)); }); filter(); return; }
      if ((el = e.target.closest("[data-goto]"))) {
        e.preventDefault(); group = "all"; query = ""; $("#search").value = ""; renderChips(); filter();
        var card = document.getElementById("cat-" + el.dataset.goto);
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash"); return;
      }
      if (e.target.closest("[data-search-open]")) { $("#catalog").scrollIntoView({ behavior: "smooth" }); setTimeout(function () { $("#search").focus({ preventScroll: true }); }, 450); return; }
      if (e.target.closest("[data-close]")) { closeModal(); return; }
      if ((el = e.target.closest("[data-lang]"))) { applyLang(el.dataset.lang); return; }
      if (e.target.closest(".nav a")) closeMenu();
    });

    $("#search").addEventListener("input", function () { query = this.value.trim().toLowerCase(); filter(); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal(); closeMenu(); }
      if (e.key === "Tab" && modal.cur) {
        var f = $$("a, button", modal.cur.el).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });

    $(".burger").addEventListener("click", function () {
      var open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open); this.setAttribute("aria-expanded", String(open));
    });

    var header = $(".header");
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 40); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  function closeMenu() { document.body.classList.remove("menu-open"); $(".burger").setAttribute("aria-expanded", "false"); }

  /* ---------- Іске қосу ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    picker.el = $("#picker"); product.el = $("#product");
    $$("[data-ig]").forEach(function (a) { a.href = window.STORE.instagram; });
    $$("[data-2gis]").forEach(function (a) { a.href = window.STORE.twoGis; });
    $("#year").textContent = new Date().getFullYear();
    $$("[data-icon]").forEach(function (el) { el.innerHTML = window.icon(el.dataset.icon); });
    collectKK();
    var saved = null;
    try { saved = new URLSearchParams(location.search).get("lang") || localStorage.getItem("ae-lang"); } catch (e) {}
    applyLang(saved || "kk");
    bind();
  });
})();
