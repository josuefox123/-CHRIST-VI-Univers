/* ==========================================================================
   CHRIST-VI Univers — comportements du site
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.CV_CONFIG || {};
  var doc = document.documentElement;
  doc.classList.remove("no-js");

  var FORMATIONS = {
    piano: "Piano",
    chant: "Chant",
    basse: "Basse"
  };

  /* ---------- Utilitaires ---------- */
  function get(path) {
    return path.split(".").reduce(function (obj, key) {
      return obj && obj[key] !== undefined ? obj[key] : undefined;
    }, CFG);
  }
  function filled(v) {
    return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== "";
  }
  function waUrl(text) {
    var base = "https://wa.me/" + (CFG.whatsapp || "");
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }
  function mailUrl(subject, body) {
    var q = [];
    if (subject) q.push("subject=" + encodeURIComponent(subject));
    if (body) q.push("body=" + encodeURIComponent(body));
    return "mailto:" + (CFG.email || "") + (q.length ? "?" + q.join("&") : "");
  }
  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* ---------- Textes issus de config.js ---------- */
  $all("[data-cv]").forEach(function (el) {
    var v = get(el.getAttribute("data-cv"));
    if (filled(v)) {
      el.textContent = v;
      el.classList.remove("cv-tbd");
    }
  });
  $all("[data-cv-list]").forEach(function (el) {
    var v = get(el.getAttribute("data-cv-list"));
    if (filled(v) && Array.isArray(v)) {
      el.innerHTML = "";
      v.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        el.appendChild(li);
      });
    }
  });

  /* ---------- Liens de contact ---------- */
  $all("[data-wa]").forEach(function (a) {
    a.href = waUrl(a.getAttribute("data-wa"));
    a.target = "_blank";
    a.rel = "noopener";
  });
  $all("[data-cv-tel]").forEach(function (a) { a.href = "tel:" + CFG.telephoneLien; });
  $all("[data-cv-mail]").forEach(function (a) {
    a.href = mailUrl(a.getAttribute("data-cv-mail") || "");
  });
  $all("[data-cv-href]").forEach(function (a) {
    var v = get(a.getAttribute("data-cv-href"));
    if (filled(v)) a.href = v;
  });

  /* ---------- Menu mobile : se referme quand on choisit un lien ---------- */
  var menu = document.getElementById("menu");
  if (menu && window.bootstrap) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a") && menu.classList.contains("show")) {
        window.bootstrap.Offcanvas.getOrCreateInstance(menu).hide();
      }
    });
  }

  /* ---------- Video YouTube : le lecteur ne se charge qu'au clic ---------- */
  $all(".cv-video[data-yt-video]").forEach(function (box) {
    var btn = box.querySelector(".cv-video-play");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var id = box.getAttribute("data-yt-video");
      var list = box.getAttribute("data-yt-list");
      var src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
        "?autoplay=1&rel=0&playsinline=1" + (list ? "&list=" + encodeURIComponent(list) : "");
      var frame = document.createElement("iframe");
      frame.src = src;
      frame.title = "Vidéo YouTube : " + (box.getAttribute("data-yt-title") || "Cyriaque Hounto");
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allowFullscreen = true;
      box.replaceChild(frame, btn);
      frame.focus();
    });
  });

  /* ---------- Annee du pied de page ---------- */
  $all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Formulaires -> WhatsApp ---------- */
  function val(form, name) {
    var el = form.elements[name];
    if (!el) return "";
    if (el.length !== undefined && el.tagName !== "SELECT") {
      var checked = $all("input[name='" + name + "']:checked", form)[0];
      return checked ? checked.value : "";
    }
    return (el.value || "").trim();
  }

  function showDone(form, url) {
    var box = form.querySelector(".cv-form-done");
    if (!box) return;
    var link = box.querySelector("a[data-done-link]");
    if (link) link.href = url;
    box.hidden = false;
    box.focus();
  }

  function handle(form, buildMessage) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        var first = form.querySelector(":invalid");
        if (first) first.focus();
        return;
      }
      form.classList.remove("was-validated");
      var url = waUrl(buildMessage(form));
      window.open(url, "_blank", "noopener");
      showDone(form, url);
    });
  }

  var inscription = document.getElementById("form-inscription");
  if (inscription) {
    // Formation pre-selectionnee via ?formation=piano
    var wanted = new URLSearchParams(window.location.search).get("formation");
    if (wanted && FORMATIONS[wanted]) inscription.elements.formation.value = wanted;

    handle(inscription, function (f) {
      var lines = [
        "Bonjour CHRIST-VI Univers, je souhaite m'inscrire.",
        "",
        "Nom : " + val(f, "nom"),
        "Téléphone : " + val(f, "telephone"),
        "Formation : " + (FORMATIONS[val(f, "formation")] || val(f, "formation")),
        "Niveau actuel : " + val(f, "niveau")
      ];
      if (val(f, "age")) lines.push("Âge : " + val(f, "age"));
      if (val(f, "dispo")) lines.push("Disponibilités : " + val(f, "dispo"));
      if (val(f, "message")) lines.push("", val(f, "message"));
      return lines.join("\n");
    });
  }

  var contact = document.getElementById("form-contact");
  if (contact) {
    handle(contact, function (f) {
      var lines = ["Bonjour CHRIST-VI Univers,", "", val(f, "message"), "", "— " + val(f, "nom")];
      return lines.join("\n");
    });
  }

  /* ---------- Sommaire de la page Formations ---------- */
  var toc = $all(".cv-toc ol a");
  if (toc.length && "IntersectionObserver" in window) {
    var byId = {};
    toc.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          toc.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
          var a = byId[en.target.id];
          if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    Object.keys(byId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) obs.observe(s);
    });
  }

  /* ---------- Apparition au defilement ---------- */
  var reveal = $all(".cv-reveal");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reveal.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      reveal.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            ro.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
      reveal.forEach(function (el) { ro.observe(el); });
    }
  }
})();
