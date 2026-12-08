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
      btn.setAttribute("data-video-id", v.id);
      btn.addEventListener("click", function () { ouvrirLecteur(items, i, btn); });
      li.appendChild(btn);
      frag.appendChild(li);
    });
    list.appendChild(frag);
  }

  /* ---------- Partage : le lien envoye mene toujours au site ---------- */
  var SITE = (CFG.siteUrl || window.location.origin).replace(/\/+$/, "");
  var PARTAGE_NATIF = !!navigator.share && !!window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  var nPartage = 0;

  function lienPartage(v) { return SITE + "/v/" + encodeURIComponent(v.id); }
  function accroche(v) {
    var quoi = v.format === "horizontal" && v.titre
      ? "La leçon « " + v.titre + " » de CHRIST-VI Univers"
      : "Une vidéo de CHRIST-VI Univers";
    return "🎵 " + quoi + ", centre de formation musicale à Djadjo (Aïdégnon) : piano, chant, basse.";
  }
  function messagePartage(v) { return accroche(v) + "\nRegardez-la sur notre site : " + lienPartage(v); }

  function creerPartage() {
    nPartage += 1;
    var listeId = "cv-share-list-" + nPartage;
    var box = document.createElement("div");
    box.className = "cv-share";
    box.innerHTML =
      '<div class="cv-share-main">' +
        '<a class="btn btn-cv-gold cv-share-wa" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Partager sur WhatsApp</a>' +
        '<button type="button" class="btn btn-cv-ghost cv-share-more"><i class="bi bi-share" aria-hidden="true"></i> Autres</button>' +
      "</div>" +
      '<ul class="cv-share-list" id="' + listeId + '" hidden>' +
        '<li><a class="cv-share-opt" data-net="facebook" target="_blank" rel="noopener"><i class="bi bi-facebook" aria-hidden="true"></i><span>Facebook</span></a></li>' +
        '<li><a class="cv-share-opt" data-net="telegram" target="_blank" rel="noopener"><i class="bi bi-telegram" aria-hidden="true"></i><span>Telegram</span></a></li>' +
        '<li><a class="cv-share-opt" data-net="email"><i class="bi bi-envelope" aria-hidden="true"></i><span>E-mail</span></a></li>' +
        '<li><button type="button" class="cv-share-opt" data-net="copier"><i class="bi bi-link-45deg" aria-hidden="true"></i><span>Copier le lien</span></button></li>' +
        (navigator.share ? '<li><button type="button" class="cv-share-opt" data-net="natif"><i class="bi bi-three-dots" aria-hidden="true"></i><span>Plus</span></button></li>' : "") +
      "</ul>" +
      '<p class="cv-share-status" role="status" aria-live="polite"></p>';

    var plus = box.querySelector(".cv-share-more");
    var liste = box.querySelector(".cv-share-list");
    if (!PARTAGE_NATIF) {
      plus.setAttribute("aria-expanded", "false");
      plus.setAttribute("aria-controls", listeId);
    }
    plus.addEventListener("click", function () {
      if (PARTAGE_NATIF) { partageNatif(box); return; }
      var ouvrir = liste.hidden;
      liste.hidden = !ouvrir;
      plus.setAttribute("aria-expanded", String(ouvrir));
    });
    box.querySelector('[data-net="copier"]').addEventListener("click", function () { copierLien(box, this); });
    var natif = box.querySelector('[data-net="natif"]');
    if (natif) natif.addEventListener("click", function () { partageNatif(box); });
    return box;
  }

  function majPartage(box, v) {
    box._video = v;
    var url = lienPartage(v);
    box.querySelector(".cv-share-wa").href = "https://wa.me/?text=" + encodeURIComponent(messagePartage(v));
    box.querySelector('[data-net="facebook"]').href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);
    box.querySelector('[data-net="telegram"]').href = "https://t.me/share/url?url=" + encodeURIComponent(url) +
      "&text=" + encodeURIComponent(accroche(v) + " Regardez-la sur notre site.");
    box.querySelector('[data-net="email"]').href = "mailto:?subject=" + encodeURIComponent("Une vidéo de CHRIST-VI Univers") +
      "&body=" + encodeURIComponent(messagePartage(v));
    box.querySelector(".cv-share-status").textContent = "";
  }

  function partageNatif(box) {
    var v = box._video;
    navigator.share({
      title: "CHRIST-VI Univers",
      text: accroche(v) + "\nRegardez-la sur notre site :",
      url: lienPartage(v)
    }).catch(function () { /* partage annule */ });
  }

  function annoncer(box, msg) {
    var st = box.querySelector(".cv-share-status");
    st.textContent = msg;
    clearTimeout(box._minuteur);
    box._minuteur = setTimeout(function () { st.textContent = ""; }, 6000);
  }
  function copieManuelle(box, texte, bouton) {
    var t = document.createElement("textarea");
    t.value = texte;
    t.setAttribute("readonly", "");
    t.className = "cv-share-tmp";
    box.appendChild(t);
    t.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    box.removeChild(t);
    if (bouton) bouton.focus();
    return ok;
  }
  function copierLien(box, bouton) {
    var url = lienPartage(box._video);
    var fin = function (ok) { annoncer(box, ok ? "Lien copié : " + url : "Copiez ce lien : " + url); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { fin(true); }, function () { fin(copieManuelle(box, url, bouton)); });
    } else {
      fin(copieManuelle(box, url, bouton));
    }
  }

  var lecteur = null;
  var PAGE_GALERIE = !!document.querySelector('[data-clips="tiktok"], [data-clips="youtube"]');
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
        '<div class="modal-content cv-dark">' +
          '<div class="cv-viewer-head">' +
            '<div class="cv-viewer-heading">' +
              '<p class="cv-viewer-src"><i class="bi" aria-hidden="true"></i><span></span></p>' +
              '<h2 class="cv-viewer-title" id="cv-viewer-titre"></h2>' +
            "</div>" +
            '<button type="button" class="cv-viewer-close" data-bs-dismiss="modal" aria-label="Fermer la vidéo"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
          "</div>" +
          '<div class="cv-viewer-stage"><div class="cv-viewer-frame"></div></div>' +
          '<div class="cv-viewer-foot">' +
            '<div class="cv-viewer-share"></div>' +
            '<div class="cv-viewer-navrow">' +
              '<button type="button" class="cv-viewer-nav" data-step="-1" aria-label="Vidéo précédente"><i class="bi bi-arrow-left" aria-hidden="true"></i></button>' +
              '<div class="cv-viewer-info"><span class="cv-viewer-count"></span><a class="cv-viewer-out" target="_blank" rel="noopener"></a></div>' +
              '<button type="button" class="cv-viewer-nav" data-step="1" aria-label="Vidéo suivante"><i class="bi bi-arrow-right" aria-hidden="true"></i></button>' +
            "</div>" +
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
      if (PAGE_GALERIE && window.history.replaceState) window.history.replaceState(null, "", window.location.pathname);
      if (etat.declencheur) etat.declencheur.focus();
    });
    var partage = creerPartage();
    el.querySelector(".cv-viewer-share").appendChild(partage);
    return { el: el, modal: new window.bootstrap.Modal(el), partage: partage };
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
    majPartage(lecteur.partage, v);
    // Sur la page Galerie, l'adresse suit la video : on peut la copier telle quelle
    if (PAGE_GALERIE && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + "?video=" + encodeURIComponent(v.id));
    }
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

  // Partage d'une video ecrite dans la page (lecon mise en avant)
  $all("[data-share-video]").forEach(function (slot) {
    var box = creerPartage();
    majPartage(box, {
      id: slot.getAttribute("data-share-video"),
      src: slot.getAttribute("data-share-src") || "youtube",
      format: slot.getAttribute("data-share-format") || "",
      titre: slot.getAttribute("data-share-title") || ""
    });
    slot.appendChild(box);
  });

  // Lien partage (/v/ID -> /galerie?video=ID) : ouvrir directement la video
  if (PAGE_GALERIE) {
    var voulue = new URLSearchParams(window.location.search).get("video");
    if (voulue && window.CSS && CSS.escape) {
      var carte = document.querySelector('.cv-clip-btn[data-video-id="' + CSS.escape(voulue) + '"]');
      var une = document.querySelector('.cv-video[data-yt-video="' + CSS.escape(voulue) + '"]');
      if (carte) {
        carte.scrollIntoView({ block: "center" });
        carte.click();
      } else if (une) {
        une.scrollIntoView({ block: "center" });
        var jouer = une.querySelector(".cv-video-play");
        if (jouer) jouer.focus({ preventScroll: true });
      }
    }
  }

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
