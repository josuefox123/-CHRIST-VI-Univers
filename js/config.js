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
  /* --- Coordonnées ------------------------------------------------------ */
  whatsapp: "2290160009228",              // format international : 229 + numéro, sans + ni espaces
  telephoneAffiche: "+229 01 60 00 92 28",
  telephoneLien: "+2290160009228",
  email: "hountocyriaque442@gmail.com",
  adresse: "Djadjo (Aïdégnon), dans la von de l'église catholique Immaculée Conception",
  pays: "Bénin",
  tiktok: "https://www.tiktok.com/@christ.v.officiel",
  tiktokNom: "@christ.v.officiel",
  googleMaps: "https://www.google.com/maps/search/?api=1&query=%C3%89glise%20catholique%20Immacul%C3%A9e%20Conception%20A%C3%AFd%C3%A9gnon",

  /* --- À COMPLÉTER : horaires et conditions ----------------------------- */
  horaires: "",            // ex. "Lundi au samedi, 9 h – 19 h"
  ageMinimum: "",          // ex. "7 ans"
  fraisInscription: "",    // ex. "5 000 FCFA (une fois par an)"
  modalitesPaiement: "",   // ex. "Mensuel, en espèces ou Mobile Money"
  piecesAFournir: [],      // ex. ["Une photo d'identité", "Une copie de pièce d'identité"]

  /* --- À COMPLÉTER : détail de chaque formation ------------------------- */
  formations: {
    piano:    { duree: "", rythme: "", tarif: "" },  // ex. duree: "9 mois", rythme: "2 séances / semaine", tarif: "15 000 FCFA / mois"
    chant:    { duree: "", rythme: "", tarif: "" },
    guitare:  { duree: "", rythme: "", tarif: "" },
    batterie: { duree: "", rythme: "", tarif: "" }
  }
};
