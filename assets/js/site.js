/* Jnan Narjiss — comportements du site. Aucune dépendance. */
(function () {
  "use strict";

  var WA = "212624487810";
  var MAIL = "jnannarjiss@gmail.com";
  var PAX_KEY = "jn-pax";
  var PAX = [2, 4, 6];
  var root = document.documentElement;
  var body = document.body;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.classList.add("js");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  /* Textes selon la langue de la page (fr par défaut, en sous /en/) --------- */
  var LANG = (root.lang || "fr").slice(0, 2) === "en" ? "en" : "fr";
  var T = {
    fr: {
      num: "fr-FR", cur: "DH", trav: "voyageurs", travShort: "voy.", perPers: "/ pers.",
      book: "Réserver", stays3: "3 séjours", from: "Dès",
      waPack: function (pack, n) { return "Bonjour Jnan Narjiss, je souhaite réserver le séjour « " + pack + " » pour " + n + " voyageurs. Quelles sont vos disponibilités ?"; },
      waHome: function (n) { return "Bonjour Jnan Narjiss, nous sommes " + n + " voyageurs et souhaitons réserver un séjour. Quelles sont vos disponibilités ?"; },
      qK: "Une question ?", qV: "Écrivez-nous sur WhatsApp",
      hello: "Bonjour Jnan Narjiss,", profile: "Profil : ", stay: "Séjour : ", travellers: "Voyageurs : ",
      dates: "Dates souhaitées : ", tbd: "à définir", needs: "À prévoir : ", subject: "Demande de séjour — ",
      mute: "Couper", muteLabel: "Couper le son", listen: "Écouter", listenLabel: "Écouter Bouchra"
    },
    en: {
      num: "en-GB", cur: "MAD", trav: "travellers", travShort: "trav.", perPers: "/ person",
      book: "Book", stays3: "3 stays", from: "From",
      waPack: function (pack, n) { return "Hello Jnan Narjiss, I would like to book the “" + pack + "” stay for " + n + " travellers. What dates are available?"; },
      waHome: function (n) { return "Hello Jnan Narjiss, we are " + n + " travellers and would like to book a stay. What dates are available?"; },
      qK: "A question?", qV: "Message us on WhatsApp",
      hello: "Hello Jnan Narjiss,", profile: "Profile: ", stay: "Stay: ", travellers: "Travellers: ",
      dates: "Preferred dates: ", tbd: "to be confirmed", needs: "To arrange: ", subject: "Stay request — ",
      mute: "Mute", muteLabel: "Mute the sound", listen: "Listen", listenLabel: "Listen to Bouchra"
    }
  }[LANG];

  var fmt = function (n) { return Math.round(n).toLocaleString(T.num).replace(/[   ]/g, " ") + " " + T.cur; };
  var waUrl = function (text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); };

  /* En-tête ---------------------------------------------------------------- */
  var header = $(".header");
  var onScrollHeader = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* Menu mobile ------------------------------------------------------------ */
  var burger = $(".burger");
  var nav = $("#nav");
  if (burger && nav) {
    var setOpen = function (open) {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", open);
      body.classList.toggle("menu-open", open);
    };
    burger.addEventListener("click", function () { setOpen(burger.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    window.matchMedia("(min-width: 1061px)").addEventListener("change", function (m) { if (m.matches) setOpen(false); });
  }

  /* Apparitions ------------------------------------------------------------ */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Prix selon le nombre de voyageurs -------------------------------------- */
  function readPax() {
    try { var v = parseInt(localStorage.getItem(PAX_KEY), 10); if (PAX.indexOf(v) > -1) return v; } catch (e) {}
    return 6;
  }
  function savePax(v) { try { localStorage.setItem(PAX_KEY, String(v)); } catch (e) {} }
  var prices = function (el) { return el.dataset.prices.split(",").map(Number); };

  function tween(el, to, animate) {
    var from = parseFloat(el.dataset.v);
    el.dataset.v = to;
    if (!animate || reduce || isNaN(from) || from === to) { el.textContent = fmt(to); return; }
    var t0 = performance.now(), d = 520;
    (function step(t) {
      var k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (k < 1 && el.dataset.v == to) requestAnimationFrame(step);
    })(t0);
  }

  var current = readPax();

  function applyPax(pax, animate) {
    var idx = PAX.indexOf(pax);
    $$("button[data-pax]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(parseInt(b.dataset.pax, 10) === pax));
    });
    $$("strong[data-prices]").forEach(function (el) { tween(el, prices(el)[idx], animate); });
    $$("[data-pax-label]").forEach(function (el) { el.textContent = pax + " " + T.trav; });
    $$("[data-wa-pack]").forEach(function (a) {
      a.href = waUrl(T.waPack(a.dataset.waPack, pax));
    });
    updateBar();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-pax]");
    if (!b) return;
    current = parseInt(b.dataset.pax, 10);
    savePax(current);
    applyPax(current, true);
  });

  /* Barre de réservation (mobile) ------------------------------------------ */
  var bar = $(".bar");
  var barMode = body.dataset.bar || "question";
  var activeFiche = null;

  function updateBar() {
    if (!bar) return;
    var k = $("[data-bar-k]", bar), v = $("[data-bar-v]", bar), go = $("[data-bar-go]", bar), lbl = $("[data-bar-label]", bar);
    var idx = PAX.indexOf(current);
    if (activeFiche) {
      var p = prices(activeFiche)[idx];
      k.textContent = activeFiche.dataset.pack;
      v.textContent = fmt(p) + " " + T.perPers + " · " + current + " " + T.travShort;
      lbl.textContent = T.book;
      go.href = waUrl(T.waPack(activeFiche.dataset.pack, current));
    } else if (barMode === "home") {
      var all = $$(".card [data-prices]").map(function (el) { return prices(el)[idx]; });
      k.textContent = T.stays3 + " · " + current + " " + T.trav;
      v.textContent = T.from + " " + fmt(Math.min.apply(null, all)) + " " + T.perPers;
      lbl.textContent = T.book;
      go.href = waUrl(T.waHome(current));
    } else {
      k.textContent = T.qK;
      v.textContent = T.qV;
      lbl.textContent = "WhatsApp";
      go.href = "https://wa.me/" + WA;
    }
  }

  if (bar && barMode !== "off") {
    var hideZones = $$(".hero, .cta, .footer");
    var inZone = new Set();
    var syncBar = function () {
      var past = window.scrollY > window.innerHeight * 0.5;
      bar.classList.toggle("is-on", past && inZone.size === 0);
    };
    if ("IntersectionObserver" in window) {
      var zo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) inZone.add(en.target); else inZone.delete(en.target); });
        syncBar();
      }, { threshold: 0.12 });
      hideZones.forEach(function (z) { zo.observe(z); });
    }
    window.addEventListener("scroll", syncBar, { passive: true });
    syncBar();
  } else if (bar) {
    bar.remove();
    bar = null;
  }

  /* Séjours : fiche active (sous-navigation + barre) ------------------------ */
  var fiches = $$(".fiche[data-pack]");
  if (fiches.length && "IntersectionObserver" in window) {
    var links = $$(".jump a");
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        activeFiche = en.target;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("is-on", on);
          if (on && a.parentNode.scrollWidth > a.parentNode.clientWidth) {
            a.parentNode.scrollTo({ left: a.offsetLeft - a.parentNode.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
          }
        });
        updateBar();
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    fiches.forEach(function (f) { fo.observe(f); });
    var after = $("#comparer");
    if (after) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && en.boundingClientRect.top < window.innerHeight * 0.5) {
            activeFiche = null;
            links.forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("href") === "#comparer"); });
            updateBar();
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" }).observe(after);
    }
  }

  applyPax(current, false);

  /* Choisir un séjour ------------------------------------------------------ */
  var cards = $(".cards");
  var guide = $$(".guide button[data-match]");
  guide.forEach(function (b) {
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") !== "true";
      guide.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b && on)); });
      $$(".card[data-card]").forEach(function (c) {
        var match = c.dataset.card === b.dataset.match;
        c.classList.toggle("is-match", on && match);
        c.classList.toggle("is-dim", on && !match);
        if (on && match && cards && cards.scrollWidth > cards.clientWidth) {
          cards.scrollTo({ left: c.offsetLeft - cards.offsetLeft - parseFloat(getComputedStyle(cards).paddingLeft), behavior: reduce ? "auto" : "smooth" });
        }
      });
    });
  });

  /* Points du carrousel (mobile) */
  var dots = $$(".dots i");
  if (cards && dots.length) {
    var syncDots = function () {
      var items = cards.children, best = 0, bestD = Infinity;
      for (var i = 0; i < items.length; i++) {
        var d = Math.abs(items[i].offsetLeft - cards.offsetLeft - cards.scrollLeft - parseFloat(getComputedStyle(cards).paddingLeft));
        if (d < bestD) { bestD = d; best = i; }
      }
      dots.forEach(function (dot, i) { dot.classList.toggle("is-on", i === best); });
    };
    cards.addEventListener("scroll", syncDots, { passive: true });
    syncDots();
  }

  /* Récit sur carte -------------------------------------------------------- */
  var map = $(".map");
  var days = $$(".day[data-day]");
  if (map && days.length && "IntersectionObserver" in window) {
    var pins = $$(".pin[data-days]", map);
    var setDay = function (n) {
      map.dataset.day = n;
      days.forEach(function (d) { d.classList.toggle("is-active", d.dataset.day === n); });
      pins.forEach(function (p) { p.classList.toggle("is-on", p.dataset.days.split(",").indexOf(n) > -1); });
    };
    setDay("0");
    var dio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setDay(en.target.dataset.day); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    days.forEach(function (d) { dio.observe(d); });
  }

  /* Le fil ----------------------------------------------------------------- */
  var main = $("main");
  var tps = $$(".tp");
  if (main && tps.length > 1 && "getTotalLength" in SVGPathElement.prototype) {
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    var path = document.createElementNS(NS, "path");
    var tip = document.createElementNS(NS, "circle");
    svg.setAttribute("class", "thread");
    svg.setAttribute("aria-hidden", "true");
    tip.setAttribute("r", "4.5");
    svg.appendChild(path); svg.appendChild(tip);
    main.prepend(svg);

    var len = 0, samples = [], top0 = 0, ticking = false;

    var layout = function () {
      var mr = main.getBoundingClientRect();
      top0 = mr.top + window.scrollY;
      var w = main.clientWidth, h = main.scrollHeight;
      svg.setAttribute("width", w); svg.setAttribute("height", h);
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      var p = tps.map(function (t) { var r = t.getBoundingClientRect(); return [r.left - mr.left, r.top - mr.top]; });
      var d = "M" + p[0][0].toFixed(1) + " " + p[0][1].toFixed(1);
      for (var i = 0; i < p.length - 1; i++) {
        var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
        var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        var c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += " C" + c1[0].toFixed(1) + " " + c1[1].toFixed(1) + " " + c2[0].toFixed(1) + " " + c2[1].toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
      }
      path.setAttribute("d", d);
      len = path.getTotalLength();
      path.style.strokeDasharray = len + " " + len;
      samples = [];
      var maxY = -Infinity, N = 400;
      for (var s = 0; s <= N; s++) {
        var l = len * s / N, pt = path.getPointAtLength(l);
        maxY = Math.max(maxY, pt.y);
        samples.push([l, maxY]);
      }
      draw();
    };

    var draw = function () {
      ticking = false;
      if (!len) return;
      var drawn = len;
      if (!reduce) {
        var target = window.scrollY + window.innerHeight * 0.62 - top0;
        var lo = 0, hi = samples.length - 1;
        if (target <= samples[0][1]) drawn = 0;
        else if (target < samples[hi][1]) {
          while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (samples[mid][1] < target) lo = mid; else hi = mid; }
          var a = samples[lo], b = samples[hi], k = (target - a[1]) / Math.max(1, b[1] - a[1]);
          drawn = a[0] + (b[0] - a[0]) * k;
        }
      }
      path.style.strokeDashoffset = String(len - drawn);
      var pt = path.getPointAtLength(Math.max(0.01, drawn));
      tip.setAttribute("cx", pt.x); tip.setAttribute("cy", pt.y);
      tip.style.opacity = drawn > 1 && drawn < len - 1 ? "1" : "0";
    };

    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
    var relayout = function () { requestAnimationFrame(layout); };
    if ("ResizeObserver" in window) new ResizeObserver(relayout).observe(main);
    else window.addEventListener("resize", relayout);
    window.addEventListener("load", relayout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    layout();
  }

  /* Formulaire de demande → WhatsApp ou e-mail ----------------------------- */
  var form = document.getElementById("demande");
  if (form) {
    var params = new URLSearchParams(location.search);
    var preset = params.get("sejour");
    if (preset && form.sejour) {
      Array.prototype.forEach.call(form.sejour.options, function (o) { if (o.value === preset) o.selected = true; });
    }
    if (params.get("profil") === "agence") {
      $$('input[name="profil"]', form).forEach(function (r) { r.checked = r.hasAttribute("data-pro"); });
    }
    if (form.voyageurs) form.voyageurs.value = String(current);

    var build = function () {
      var f = new FormData(form);
      var besoins = f.getAll("besoins");
      var lines = [
        T.hello,
        "",
        T.profile + (f.get("profil") || "—"),
        T.stay + (f.get("sejour") || "—"),
        T.travellers + (f.get("voyageurs") || "—"),
        T.dates + (f.get("dates") || T.tbd),
        besoins.length ? T.needs + besoins.join(", ") : "",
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
      var text = build();
      if (via === "mail") {
        var subject = T.subject + (form.sejour.value || "Jnan Narjiss");
        location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      } else {
        window.open(waUrl(text), "_blank", "noopener");
      }
    });
  }

  /* Héros : vidéo de Bouchra (muette en boucle, son au clic) ---------------- */
  var film = $(".hero__film");
  if (film) {
    var hv = $("video", film), snd = $(".hero__sound", film), bar = $(".hero__progress span", film);
    var heard = false;
    if (hv && bar) {
      var tick = function () {
        if (hv.duration) bar.style.transform = "scaleX(" + (hv.currentTime / hv.duration).toFixed(4) + ")";
        if (!hv.paused) requestAnimationFrame(tick);
      };
      hv.addEventListener("play", function () { requestAnimationFrame(tick); });
      hv.addEventListener("seeked", tick);
    }
    if (hv && snd) {
      var label = $("span", snd);
      snd.addEventListener("click", function () {
        var on = hv.muted;
        hv.muted = !on;
        if (on && !heard) { hv.currentTime = 0; heard = true; }
        if (on) { var p = hv.play(); if (p && p.catch) p.catch(function () {}); }
        snd.setAttribute("aria-pressed", String(on));
        snd.setAttribute("aria-label", on ? T.muteLabel : T.listenLabel);
        if (label) label.textContent = on ? T.mute : T.listen;
      });
    }
  }

  /* Bouton WhatsApp flottant : masqué tant que le héros est à l'écran ------- */
  var waFloat = $(".wa-float"), heroEl = $(".hero");
  if (waFloat && heroEl && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      waFloat.classList.toggle("is-hidden", entries[0].isIntersecting);
    }, { threshold: 0.35 }).observe(heroEl);
  }

  /* Vidéos ------------------------------------------------------------------ */
  // Lecteur : la vidéo ne se charge qu'au clic, puis passe aux commandes natives.
  $$(".player").forEach(function (fig) {
    var v = $("video", fig), btn = $(".player__play", fig);
    if (!v || !btn) return;
    btn.addEventListener("click", function () {
      v.controls = true;
      fig.classList.add("is-playing");
      var p = v.play();
      if (p && p.catch) p.catch(function () { fig.classList.toggle("is-playing", false); });
    });
  });
  // Une seule vidéo sonore à la fois : lancer un reel met les autres en pause.
  document.addEventListener("play", function (e) {
    var v = e.target;
    if (!(v instanceof HTMLVideoElement) || v.muted) return;
    $$("video").forEach(function (o) { if (o !== v && !o.paused && !o.muted) o.pause(); });
  }, true);

  // Boucle d'ambiance (muette) : lue seulement à l'écran, jamais si le visiteur
  // réduit les animations ou économise ses données.
  var saveData = navigator.connection && navigator.connection.saveData;
  $$("video[data-autoplay]").forEach(function (v) {
    if (reduce || saveData) { v.autoplay = false; v.preload = "metadata"; v.pause(); return; }
    if (!("IntersectionObserver" in window)) { v.play(); return; }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.1 }).observe(v);
  });

  /* Année ------------------------------------------------------------------ */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
