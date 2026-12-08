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

  /* ---------- Galerie : vignettes TikTok / YouTube et lecteur ---------- */
  var GAL = CFG.galerie || {};
  var TIKTOK_PROFIL = (CFG.tiktok || "https://www.tiktok.com/@christ.v.officiel").replace(/\/+$/, "");
  var SOURCES = {
    tiktok: {
      nom: "TikTok",
      compte: CFG.tiktokNom || "@christ.v.officiel",
      icone: "bi-tiktok",
      lecteur: function (v) {
        return "https://www.tiktok.com/player/v1/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0&description=1&music_info=1";
      },
      lien: function (v) { return TIKTOK_PROFIL + "/video/" + encodeURIComponent(v.id); },
      image: function () { return ""; }
    },
    youtube: {
      nom: "YouTube",
      compte: "Cyriaque Hounto",
      icone: "bi-youtube",
      lecteur: function (v) {
        return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0&playsinline=1";
      },
      lien: function (v) {
        return "https://www.youtube.com/" + (v.format === "horizontal" ? "watch?v=" : "shorts/") + encodeURIComponent(v.id);
      },
      image: function (v) {
        return "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + (v.format === "horizontal" ? "/hqdefault.jpg" : "/oardefault.jpg");
      }
    }
  };

  function clipsDe(src) {
    return (GAL[src] || []).filter(function (v) { return v && v.id; }).map(function (v) {
      var c = {}; Object.keys(v).forEach(function (k) { c[k] = v[k]; }); c.src = src; return c;
    });
  }
  function clipsAccueil() {
    var tous = clipsDe("tiktok").concat(clipsDe("youtube"));
    return (GAL.accueil || []).map(function (id) {
      return tous.filter(function (v) { return v.id === id; })[0];
    }).filter(Boolean).slice(0, 6);
  }

  function renderClips(list, items) {
    var frag = document.createDocumentFragment();
    items.forEach(function (v, i) {
      var s = SOURCES[v.src];
      var li = document.createElement("li");
      li.className = "cv-clip";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cv-clip-btn";
      btn.setAttribute("aria-label", "Lire la vidéo " + s.nom + (v.titre ? " « " + v.titre + " »" : "") + " (" + (i + 1) + " sur " + items.length + ")");
      var src = v.image || s.image(v);
      if (src) {
        var img = document.createElement("img");
        img.loading = "lazy";
        img.decoding = "async";
        img.width = 360;
        img.height = 640;
        img.alt = "";
        img.addEventListener("error", function () { btn.classList.add("is-plain"); img.remove(); });
        img.src = src;
        btn.appendChild(img);
      } else {
        btn.classList.add("is-plain");
      }
      btn.insertAdjacentHTML("beforeend",
        '<span class="cv-clip-badge" aria-hidden="true"><i class="bi ' + s.icone + '"></i>' + s.nom + "</span>" +
        '<span class="cv-clip-play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>');
      if (v.titre) {
        var t = document.createElement("span");
        t.className = "cv-clip-title";
        t.setAttribute("aria-hidden", "true");
        t.textContent = v.titre;
        btn.appendChild(t);
      }
      btn.addEventListener("click", function () { ouvrirLecteur(items, i, btn); });
      li.appendChild(btn);
      frag.appendChild(li);
    });
    list.appendChild(frag);
  }

  var lecteur = null;
  var etat = { items: [], i: 0, declencheur: null };

  function construireLecteur() {
    var el = document.createElement("div");
    el.className = "modal fade cv-viewer";
    el.id = "cv-viewer";
    el.tabIndex = -1;
    el.setAttribute("aria-labelledby", "cv-viewer-titre");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="modal-dialog modal-dialog-centered modal-fullscreen-md-down">' +
        '<div class="modal-content">' +
          '<div class="cv-viewer-head">' +
            '<div class="cv-viewer-heading">' +
              '<p class="cv-viewer-src"><i class="bi" aria-hidden="true"></i><span></span></p>' +
              '<h2 class="cv-viewer-title" id="cv-viewer-titre"></h2>' +
            "</div>" +
            '<button type="button" class="cv-viewer-close" data-bs-dismiss="modal" aria-label="Fermer la vidéo"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
          "</div>" +
          '<div class="cv-viewer-stage"><div class="cv-viewer-frame"></div></div>' +
          '<div class="cv-viewer-foot">' +
            '<button type="button" class="cv-viewer-nav" data-step="-1" aria-label="Vidéo précédente"><i class="bi bi-arrow-left" aria-hidden="true"></i></button>' +
            '<div class="cv-viewer-info"><span class="cv-viewer-count"></span><a class="cv-viewer-out" target="_blank" rel="noopener"></a></div>' +
            '<button type="button" class="cv-viewer-nav" data-step="1" aria-label="Vidéo suivante"><i class="bi bi-arrow-right" aria-hidden="true"></i></button>' +
          "</div>" +
        "</div>" +
      "</div>";
    document.body.appendChild(el);

    $all(".cv-viewer-nav", el).forEach(function (b) {
      b.addEventListener("click", function () { afficher(etat.i + Number(b.getAttribute("data-step"))); });
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") afficher(etat.i - 1);
      if (e.key === "ArrowRight") afficher(etat.i + 1);
    });
    el.addEventListener("hidden.bs.modal", function () {
      el.querySelector(".cv-viewer-frame").innerHTML = "";
      if (etat.declencheur) etat.declencheur.focus();
    });
    return { el: el, modal: new window.bootstrap.Modal(el) };
  }

  function afficher(i) {
    var n = etat.items.length;
    etat.i = (i + n) % n;
    var v = etat.items[etat.i];
    var s = SOURCES[v.src];
    var el = lecteur.el;
    var titre = v.titre || s.compte;
    el.classList.toggle("is-wide", v.format === "horizontal");
    el.querySelector(".cv-viewer-src .bi").className = "bi " + s.icone;
    el.querySelector(".cv-viewer-src span").textContent = s.nom;
    el.querySelector(".cv-viewer-title").textContent = titre;
    el.querySelector(".cv-viewer-count").textContent = (etat.i + 1) + " / " + n;
    var out = el.querySelector(".cv-viewer-out");
    out.href = s.lien(v);
    out.innerHTML = "Voir sur " + s.nom + ' <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>';
    $all(".cv-viewer-nav", el).forEach(function (b) { b.hidden = n < 2; });
    var frame = document.createElement("iframe");
    frame.src = s.lecteur(v);
    frame.title = "Vidéo " + s.nom + " : " + titre;
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write; web-share";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    var box = el.querySelector(".cv-viewer-frame");
    var apercu = v.image || s.image(v);
    box.style.backgroundImage = apercu
      ? "linear-gradient(rgba(14, 10, 16, .55), rgba(14, 10, 16, .55)), url(\"" + apercu.replace(/"/g, "%22") + "\")"
      : "";
    box.innerHTML = "";
    box.appendChild(frame);
  }

  function ouvrirLecteur(items, i, declencheur) {
    if (!window.bootstrap || !window.bootstrap.Modal) {
      window.open(SOURCES[items[i].src].lien(items[i]), "_blank", "noopener");
      return;
    }
    if (!lecteur) lecteur = construireLecteur();
    etat.items = items;
    etat.declencheur = declencheur;
    afficher(i);
    lecteur.modal.show();
  }

  $all("[data-clips]").forEach(function (list) {
    var quoi = list.getAttribute("data-clips");
    var items = quoi === "accueil" ? clipsAccueil() : clipsDe(quoi);
    if (items.length) renderClips(list, items);
  });
  $all("[data-clips-count]").forEach(function (el) {
    var n = clipsDe(el.getAttribute("data-clips-count")).length + Number(el.getAttribute("data-clips-extra") || 0);
    if (n) el.textContent = n + (n > 1 ? " vidéos" : " vidéo");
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
