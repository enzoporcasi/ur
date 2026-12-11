(function () {
  var CONTACT = {
    whatsapp: "39123456789",
    email: "germana.porcasi@gmail.com"
  };

  var STORAGE_KEY = "ur-lang";
  var LANGS = ["it", "en", "he", "ar"];
  var RTL = ["he", "ar"];

  function currentLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage non disponibile */ }
    if (LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "it").toLowerCase().slice(0, 2);
    if (nav === "iw") nav = "he";
    return LANGS.indexOf(nav) !== -1 ? nav : "en";
  }

  // Sostituisce i testi: l'originale italiano viene salvato la prima volta per poter tornare indietro.
  function swap(el, attr, key, lang) {
    var store = "i18nIt" + (attr || "Html").replace(/^./, function (c) { return c.toUpperCase(); });
    if (el.dataset[store] === undefined) {
      el.dataset[store] = attr ? (el.getAttribute(attr) || "") : el.innerHTML;
    }
    var dict = window.I18N[lang] || {};
    var value = lang !== "it" && dict[key] !== undefined ? dict[key] : el.dataset[store];
    if (attr) el.setAttribute(attr, value); else el.innerHTML = value;
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL.indexOf(lang) !== -1 ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { swap(el, null, el.dataset.i18n, lang); });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) { swap(el, "alt", el.dataset.i18nAlt, lang); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) { swap(el, "placeholder", el.dataset.i18nPlaceholder, lang); });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  function setLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage non disponibile */ }
    applyLang(lang);
  }

  function initLang() {
    applyLang(currentLang());
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.dataset.lang); });
    });
  }

  function initMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("menu");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function initLightbox() {
    var gallery = document.querySelector("[data-lightbox]");
    var box = document.querySelector(".lightbox");
    if (!gallery || !box) return;

    var images = Array.prototype.slice.call(gallery.querySelectorAll("img"));
    var img = box.querySelector("img");
    var caption = box.querySelector("figcaption");
    var index = 0;

    function show(i) {
      index = (i + images.length) % images.length;
      img.src = images[index].src;
      img.alt = images[index].alt;
      caption.textContent = images[index].alt;
    }
    function open(i) {
      show(i);
      box.classList.add("open");
      document.body.style.overflow = "hidden";
      box.querySelector(".lb-close").focus();
    }
    function close() {
      box.classList.remove("open");
      document.body.style.overflow = "";
      gallery.querySelectorAll("button")[index].focus();
    }

    gallery.querySelectorAll("button").forEach(function (btn, i) {
      btn.addEventListener("click", function () { open(i); });
    });
    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
    box.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  function formatDate(value) {
    var p = value.split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : value;
  }

  function initForm() {
    var form = document.getElementById("booking-form");
    if (!form) return;

    var checkin = form.elements.checkin;
    var checkout = form.elements.checkout;
    var error = document.getElementById("form-error");
    checkin.min = new Date().toISOString().slice(0, 10);
    checkin.addEventListener("change", function () { checkout.min = checkin.value; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {
        name: form.elements.name.value.trim(),
        checkin: checkin.value,
        checkout: checkout.value,
        guests: form.elements.guests.value,
        message: form.elements.message.value.trim()
      };

      if (!data.name || !data.checkin || !data.checkout || data.checkout <= data.checkin) {
        error.hidden = false;
        return;
      }
      error.hidden = true;

      var t = window.I18N_MSG[document.documentElement.lang] || window.I18N_MSG.it;
      var lines = [
        t.intro,
        "",
        t.name + ": " + data.name,
        t.checkin + ": " + formatDate(data.checkin),
        t.checkout + ": " + formatDate(data.checkout),
        t.guests + ": " + data.guests
      ];
      if (data.message) lines.push("", t.message + ": " + data.message);
      var text = lines.join("\n");

      var channel = e.submitter && e.submitter.dataset.channel;
      if (channel === "email") {
        window.location.href = "mailto:" + CONTACT.email +
          "?subject=" + encodeURIComponent(t.subject) +
          "&body=" + encodeURIComponent(text);
      } else {
        window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      }
    });
  }

  document.querySelectorAll(".year").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  initLang();
  initMenu();
  initLightbox();
  initForm();
})();
