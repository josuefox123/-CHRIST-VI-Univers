# CHRIST-VI Univers — site web

Site vitrine du centre de formation musicale CHRIST-VI Univers (Djadjo, Aïdégnon, Bénin).
HTML, Bootstrap 5.3 et JavaScript, sans outil de compilation. Hébergé sur Vercel.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : présentation, aperçu des formations, inscription en 3 étapes, services, contact |
| `formations.html` | Les 4 formations et leur programme par niveau |
| `inscription.html` | Conditions d'inscription et formulaire (envoi par WhatsApp) |
| `services.html` | Cours collectifs, cours particuliers, encadrement de chorales, prestations |
| `contact.html` | Coordonnées et formulaire de message (WhatsApp) |
| `404.html` | Page d'erreur |

## Mettre à jour les informations (tarifs, horaires, conditions)

Tout se trouve dans **`js/config.js`** : numéro WhatsApp, email, adresse, TikTok, horaires, âge minimum, frais d'inscription, pièces à fournir, et pour chaque formation la durée, le rythme et le tarif.

Tant qu'une valeur est vide (`""`), le site affiche un texte neutre (« Sur demande »). Remplissez-la, enregistrez, poussez sur GitHub : Vercel met le site à jour tout seul.

Exemple :

```js
fraisInscription: "5 000 FCFA",
formations: {
  piano: { duree: "9 mois", rythme: "2 séances / semaine", tarif: "15 000 FCFA / mois" },
  ...
}
```

## Mise en ligne sur Vercel (une seule fois)

1. Aller sur https://vercel.com, se connecter avec GitHub.
2. **Add New… → Project**, choisir le dépôt `-CHRIST-VI-Univers`, cliquer **Import**.
3. Framework Preset : **Other**. Ne rien changer d'autre. Cliquer **Deploy**.

Ensuite, chaque `git push` sur la branche `main` redéploie le site automatiquement.

Une fois l'adresse du site connue (par ex. `https://christ-vi-univers.vercel.app`), remplacez dans chaque page `content="assets/img/og-image.jpg"` par l'adresse complète (`https://…/assets/img/og-image.jpg`) : c'est l'image qui s'affiche quand on partage le lien sur WhatsApp ou Facebook.

## Voir le site en local

Ouvrir `index.html` dans un navigateur suffit. Pour un rendu identique à Vercel :

```bash
npx serve .
```

## Charte graphique

Couleurs, typographies, espacements et composants sont décrits dans [`DESIGN.md`](DESIGN.md) et définis en variables CSS en tête de `css/style.css`.
