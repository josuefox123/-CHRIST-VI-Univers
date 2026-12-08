# CHRIST-VI Univers — site web

Site vitrine du centre de formation musicale CHRIST-VI Univers (Djadjo, Aïdégnon, Bénin).
HTML, Bootstrap 5.3 et JavaScript, sans outil de compilation. Hébergé sur Vercel.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : présentation, vidéos à la une, le centre et son fondateur, formations, partenaire GSA, inscription en 3 étapes, services, contact |
| `formations.html` | Piano, chant, basse : niveaux, suite au Conservatoire GSA, document « Le Chant Conscient » |
| `inscription.html` | Conditions d'inscription et formulaire (envoi par WhatsApp) |
| `services.html` | Formations, parcours certifiant avec le Conservatoire GSA, production musicale |
| `galerie.html` | Vidéos TikTok et YouTube, lisibles directement sur le site |
| `contact.html` | Coordonnées et formulaire de message (WhatsApp) |
| `404.html` | Page d'erreur |

## Mettre à jour les informations (tarifs, horaires, conditions)

Tout se trouve dans **`js/config.js`** : numéro WhatsApp, email, adresse, TikTok, YouTube, horaires, âge minimum, frais d'inscription, pièces à fournir, et pour chaque formation la durée, le rythme et le tarif.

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

Adresse du site : https://christviunivers.vercel.app/. Elle est écrite en toutes lettres dans les balises de partage (`og:image`, `og:url`, `canonical`) de chaque page, dans `sitemap.xml` et dans `robots.txt` : à mettre à jour si le site change de nom de domaine.

## Voir le site en local

Ouvrir `index.html` dans un navigateur suffit. Pour un rendu identique à Vercel :

```bash
npx serve .
```

## Charte graphique

Couleurs, typographies, espacements et composants sont décrits dans [`DESIGN.md`](DESIGN.md) et définis en variables CSS en tête de `css/style.css`.

## Galerie vidéo (TikTok et YouTube)

La page `galerie.html` montre les vidéos du compte TikTok du centre (`@christ.v.officiel`) et de la chaîne YouTube de Cyriaque Hounto (`@cyriaquehounto`). L'accueil en montre 6, juste après la première section. Un appui sur une vignette ouvre la vidéo en grand sur le site (plein écran sur téléphone), avec des flèches pour passer à la suivante. Les lecteurs TikTok et YouTube ne sont chargés qu'au moment où l'on appuie : les pages restent légères sur mobile.

**Ajouter une vidéo** : dans `js/config.js`, rubrique `galerie`, copiez une ligne de la liste `tiktok` ou `youtube` et remplacez l'identifiant :

- TikTok : le grand nombre à la fin du lien, par exemple `https://www.tiktok.com/@christ.v.officiel/video/7715578895260585236` ;
- YouTube : ce qui suit `shorts/` ou `watch?v=` dans le lien.

Le `titre` est facultatif. L'`image` aussi : sans image, une vidéo YouTube prend l'image fournie par YouTube, et une vidéo TikTok s'affiche sur une carte aux couleurs du centre. Pour une image TikTok, enregistrez la couverture au format 9:16 dans `assets/img/galerie/`.

**Choisir les vidéos de l'accueil** : liste `accueil` de la même rubrique (6 identifiants au maximum, dans l'ordre d'affichage).

**Partager une vidéo** : sous chaque vidéo ouverte, « Partager sur WhatsApp » prépare un message qui renvoie vers le site (et non vers TikTok ou YouTube), par exemple `https://christviunivers.vercel.app/v/7715578895260585236`. « Autres » ouvre le partage du téléphone (Messenger, SMS, Instagram…) ; sur ordinateur, il propose Facebook, Telegram, e-mail et « Copier le lien ». La personne qui reçoit le lien arrive sur la galerie du site, la vidéo déjà ouverte.

Chaque vidéo actuelle a son aperçu de partage (logo, « Regardez la vidéo sur notre site », adresse du site et image de la vidéo) : une page dans le dossier `v/` et une image dans `assets/img/partage/`. Une vidéo ajoutée plus tard se partage aussi, avec l'aperçu général du site (le logo) ; pour lui donner son propre aperçu, il faut créer ces deux fichiers. L'adresse du site utilisée dans les liens est `siteUrl`, en tête de `js/config.js`.

**La leçon mise en avant** (« Structure des accords majeures », en haut de la partie YouTube de la galerie) est écrite dans `galerie.html`, bloc `<div class="cv-video" …>`. Pour la changer, remplacez l'identifiant (`hfQlDaiAPr8`) aux 3 endroits où il apparaît, et le titre aux 4 endroits où il apparaît. À la fin de la leçon, la lecture enchaîne les autres vidéos de la chaîne.
