/* ==========================================================================
   CHRIST-VI Univers — informations du centre
   --------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour mettre à jour les coordonnées,
   les tarifs, les durées et les conditions. Toutes les pages le lisent.

   Règle : tant qu'une valeur vaut "" (vide) ou [] (liste vide), le site
   affiche un texte neutre (« Sur demande », « Communiqué à l'inscription »).
   Dès que vous la remplissez, elle apparaît partout.
   ========================================================================== */

window.CV_CONFIG = {
  /* --- Adresse du site (utilisée dans les liens partagés) -------------- */
  siteUrl: "https://christviunivers.vercel.app",

  /* --- Coordonnées ------------------------------------------------------ */
  whatsapp: "2290160009228",              // format international : 229 + numéro, sans + ni espaces
  telephoneAffiche: "+229 01 60 00 92 28",
  telephoneLien: "+2290160009228",
  email: "hountocyriaque442@gmail.com",
  adresse: "Djadjo (Aïdégnon), dans la von de l'église catholique Immaculée Conception",
  pays: "Bénin",
  tiktok: "https://www.tiktok.com/@christ.v.officiel",
  tiktokNom: "@christ.v.officiel",
  youtube: "https://www.youtube.com/@cyriaquehounto",
  googleMaps: "https://www.google.com/maps/search/?api=1&query=%C3%89glise%20catholique%20Immacul%C3%A9e%20Conception%20A%C3%AFd%C3%A9gnon",

  /* --- À COMPLÉTER : horaires et conditions ----------------------------- */
  horaires: "",            // ex. "Lundi au samedi, 9 h – 19 h"
  ageMinimum: "",          // ex. "7 ans"
  fraisInscription: "",    // ex. "5 000 FCFA (une fois par an)"
  modalitesPaiement: "",   // ex. "Mensuel, en espèces ou Mobile Money"
  piecesAFournir: [],      // ex. ["Une photo d'identité", "Une copie de pièce d'identité"]

  /* --- À COMPLÉTER : détail de chaque formation ------------------------- */
  formations: {
    piano: { duree: "", rythme: "", tarif: "" },  // ex. duree: "9 mois", rythme: "2 séances / semaine", tarif: "15 000 FCFA / mois"
    chant: { duree: "", rythme: "", tarif: "" },
    basse: { duree: "", rythme: "", tarif: "" }
  },

  /* --- Galerie : vidéos TikTok et YouTube --------------------------------
     Pour ajouter une vidéo, copiez une ligne et changez l'identifiant :
       - TikTok : le grand nombre à la fin du lien de la vidéo
         https://www.tiktok.com/@christ.v.officiel/video/7715578895260585236
       - YouTube : ce qui suit « shorts/ » ou « watch?v= » dans le lien.
     titre   : facultatif, écrit sur la vignette.
     image   : facultatif, image d'aperçu (dossier assets/img/galerie/).
               Sans image : carte aux couleurs du centre (TikTok) ou image
               fournie par YouTube.
     format  : "horizontal" pour une vidéo YouTube classique (pas un Short).
     L'ordre des listes est l'ordre d'affichage (la plus récente en premier).
     accueil : les vidéos montrées sur la page d'accueil, dans cet ordre
               (6 au maximum). */
  galerie: {
    tiktok: [
      { id: "7715578895260585236", titre: "", image: "assets/img/galerie/tiktok-7715578895260585236.webp" },
      { id: "7714980764202487061", titre: "", image: "assets/img/galerie/tiktok-7714980764202487061.webp" },
      { id: "7713172589954256134", titre: "", image: "assets/img/galerie/tiktok-7713172589954256134.webp" },
      { id: "7712081693465054484", titre: "", image: "assets/img/galerie/tiktok-7712081693465054484.webp" },
      { id: "7709976864130993429", titre: "", image: "assets/img/galerie/tiktok-7709976864130993429.webp" },
      { id: "7666759113115733268", titre: "", image: "assets/img/galerie/tiktok-7666759113115733268.webp" },
      { id: "7664933880469802261", titre: "", image: "assets/img/galerie/tiktok-7664933880469802261.webp" },
      { id: "7664304225802849556", titre: "", image: "assets/img/galerie/tiktok-7664304225802849556.webp" },
      { id: "7657186061864619284", titre: "", image: "assets/img/galerie/tiktok-7657186061864619284.webp" },
      { id: "7656775265686736148", titre: "", image: "assets/img/galerie/tiktok-7656775265686736148.webp" }
    ],
    youtube: [
      { id: "d1sRu-b30F4", titre: "23 septembre 2024", image: "assets/img/galerie/youtube-d1sRu-b30F4.webp" },
      { id: "0lhjgP4dZ2g", titre: "Quand je m’amuse à la nappe", image: "assets/img/galerie/youtube-0lhjgP4dZ2g.webp" },
      { id: "pWnAmozpy_c", titre: "", image: "assets/img/galerie/youtube-pWnAmozpy_c.webp" },
      { id: "LC4I9RV1qf4", titre: "4 juillet 2024", image: "assets/img/galerie/youtube-LC4I9RV1qf4.webp" },
      { id: "74jPRNdWPYg", titre: "3 juillet 2024", image: "assets/img/galerie/youtube-74jPRNdWPYg.webp" },
      { id: "FLdLvcU5qCc", titre: "2 juillet 2024", image: "assets/img/galerie/youtube-FLdLvcU5qCc.webp" },
      { id: "o06d-uggKLY", titre: "1er juillet 2024", image: "assets/img/galerie/youtube-o06d-uggKLY.webp" }
    ],
    accueil: [
      "7657186061864619284",
      "pWnAmozpy_c",
      "7664933880469802261",
      "7709976864130993429",
      "d1sRu-b30F4",
      "7664304225802849556"
    ]
  }
};
