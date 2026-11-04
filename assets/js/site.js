/* Jnan Narjiss — comportements du site. Aucune dépendance. */
(function () {
  "use strict";

  var WA = "212624487810";
  var MAIL = "jnannarjiss@gmail.com";
  var PAX_KEY = "jn-pax";

  document.documentElement.classList.add("js");

  /* En-tête : filet au défilement ----------------------------------------- */
  var header = document.querySelector(".header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Menu mobile ------------------------------------------------------------ */
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    var setOpen = function (open) {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", open);
    };
    burger.addEventListener("click", function () {
      setOpen(burger.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* Apparitions ------------------------------------------------------------ */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Liens WhatsApp --------------------------------------------------------- */
  function waUrl(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  /* Prix selon le nombre de voyageurs -------------------------------------- */
  var PAX = [2, 4, 6];
  var fmt = function (n) { return n.toLocaleString("fr-FR").replace(/ | /g, " ") + " DH"; };

  function readPax() {
    try { var v = parseInt(localStorage.getItem(PAX_KEY), 10); if (PAX.indexOf(v) > -1) return v; } catch (e) {}
    return 2;
  }
  function savePax(v) { try { localStorage.setItem(PAX_KEY, String(v)); } catch (e) {} }

  function applyPax(pax) {
    var idx = PAX.indexOf(pax);

    document.querySelectorAll(".pax__group button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(parseInt(b.dataset.pax, 10) === pax));
    });
    document.querySelectorAll("[data-prices]").forEach(function (el) {
      var p = el.dataset.prices.split(",").map(Number);
      el.textContent = fmt(p[idx]);
    });
    document.querySelectorAll("[data-pax-label]").forEach(function (el) {
      el.textContent = pax + " voyageurs";
    });
    document.querySelectorAll(".grille tr[data-pax]").forEach(function (tr) {
      tr.classList.toggle("is-active", parseInt(tr.dataset.pax, 10) === pax);
    });
    document.querySelectorAll("[data-wa-pack]").forEach(function (a) {
      a.href = waUrl(
        "Bonjour Jnan Narjiss, je souhaite réserver le séjour « " + a.dataset.waPack +
        " » pour " + pax + " voyageurs. Quelles sont vos disponibilités ?"
      );
    });
  }

  var current = readPax();
  applyPax(current);
  document.querySelectorAll(".pax__group button").forEach(function (b) {
    b.addEventListener("click", function () {
      current = parseInt(b.dataset.pax, 10);
      savePax(current);
      applyPax(current);
    });
  });

  /* Formulaire de demande → WhatsApp ou e-mail ----------------------------- */
  var form = document.getElementById("demande");
  if (form) {
    var params = new URLSearchParams(location.search);
    var preset = params.get("sejour");
    if (preset && form.sejour) {
      Array.prototype.forEach.call(form.sejour.options, function (o) { if (o.value === preset) o.selected = true; });
    }
    var profil = params.get("profil");
    if (profil === "agence" && form.profil) {
      form.querySelectorAll('input[name="profil"]').forEach(function (r) { r.checked = r.value === "Agence / professionnel"; });
    }
    if (form.voyageurs) form.voyageurs.value = String(current);

    var build = function () {
      var f = new FormData(form);
      var besoins = f.getAll("besoins");
      var lines = [
        "Bonjour Jnan Narjiss,",
        "",
        "Profil : " + (f.get("profil") || "—"),
        "Séjour : " + (f.get("sejour") || "—"),
        "Voyageurs : " + (f.get("voyageurs") || "—"),
        "Dates souhaitées : " + (f.get("dates") || "à définir"),
        besoins.length ? "À prévoir : " + besoins.join(", ") : "",
        f.get("message") ? "\n" + f.get("message") : "",
        "",
        "— " + (f.get("nom") || "") + (f.get("societe") ? " (" + f.get("societe") + ")" : ""),
        f.get("email") ? f.get("email") : "",
        f.get("tel") ? f.get("tel") : ""
      ];
      return lines.filter(function (l, i, arr) { return l !== "" || (arr[i - 1] !== "" && i < arr.length - 1); }).join("\n");
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var via = e.submitter && e.submitter.dataset.via;
      var body = build();
      if (via === "mail") {
        var subject = "Demande de séjour — " + (form.sejour.value || "Jnan Narjiss");
        location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      } else {
        window.open(waUrl(body), "_blank", "noopener");
      }
    });
  }

  /* Année ------------------------------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
