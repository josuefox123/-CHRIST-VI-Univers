# DESIGN.md — CHRIST-VI Univers

Direction : **le programme de concert**. Une scène sombre (en-tête, hero, pied de page) et un livret ivoire (le contenu). L'or vient du logo ; c'est le seul accent. La portée à 5 lignes du logo sert de motif et de séparateur. Les formations se lisent comme les pièces d'un programme, numérotées I, II, III, IV.

À éviter : dégradés violet-bleu, effets de verre, émojis, texte en dégradé, trois cartes identiques, tout centrer.

> Direction choisie à partir du logo et du public visé (apprenants et familles au Bénin), pas à partir de sites de référence comparés.

## Couleurs

Toutes les valeurs sont des variables CSS dans `css/style.css` (`:root`). Les pages utilisent les noms, jamais les valeurs.

| Variable | Valeur | Rôle |
|---|---|---|
| `--cv-ink` | `#1F1424` | Texte principal ; fond des zones « scène » (en-tête, hero, pied de page, bandeaux sombres) |
| `--cv-paper` | `#FAF6EF` | Fond principal (ivoire) |
| `--cv-paper-2` | `#F1E9DC` | Bandeaux alternés, panneaux, champs au survol |
| `--cv-muted` | `#5C5061` | Texte secondaire sur ivoire (7:1) |
| `--cv-line` | `#E2D6C3` | Filets et séparateurs décoratifs |
| `--cv-line-strong` | `#857766` | Bordures de champs (≥ 3:1) |
| `--cv-plum` | `#5E2353` | **Primaire** : boutons sur ivoire, liens, anneau de focus sur ivoire (10,6:1) |
| `--cv-plum-dark` | `#481A40` | Survol et état actif du primaire |
| `--cv-gold` | `#D9A441` | **Accent** : boutons et focus sur fond sombre, chiffres romains, portées (7,9:1 sur ink) |
| `--cv-gold-deep` | `#845B12` | Or en texte sur ivoire : sur-titres, numéros (≥ 4,5:1) |
| `--cv-on-ink` | `#F3EADB` | Texte sur fond sombre (14,9:1) |
| `--cv-on-ink-muted` | `#BFB1C2` | Texte secondaire sur fond sombre (8,7:1) |
| `--cv-success` | `#2E6B47` | Confirmation d'envoi |
| `--cv-error` | `#A3261E` | Erreurs de formulaire |

Pas de mode sombre : les zones sombres font partie de la mise en page.

## Typographie

- **Titres** : Bodoni Moda (Google Fonts), 500–700, italique pour un mot d'accent. Jamais en dessous de 22 px.
- **Texte et interface** : Hanken Grotesk, 400 / 500 / 600 / 700.

| Rôle | Taille | Interligne | Graisse |
|---|---|---|---|
| Display (hero) | `clamp(2.75rem, 6.2vw, 5.25rem)` | 1.02 | Bodoni 600 |
| H1 de page | `clamp(2.25rem, 4.6vw, 3.75rem)` | 1.06 | Bodoni 600 |
| H2 | `clamp(1.85rem, 3.2vw, 2.6rem)` | 1.12 | Bodoni 600 |
| H3 | `1.5rem` | 1.25 | Bodoni 600 |
| Chapô | `1.2rem` | 1.6 | Hanken 400 |
| Corps | `1.0625rem` (17 px) | 1.65 | Hanken 400 |
| Petit | `0.875rem` | 1.5 | Hanken 500 |
| Sur-titre | `0.8125rem`, capitales, interlettrage 0.14em | 1.3 | Hanken 600 |

Largeur de lecture : 65 caractères maximum (`--cv-measure: 65ch`).

## Espacement

Échelle en base 8 : `4 · 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128` px (`--cv-s1` à `--cv-s9`).
Sections : 96 px de marge verticale sur ordinateur, 64 px sur mobile (`--cv-section`). Conteneur : 1200 px max.

## Forme et profondeur

- Rayon : `2px` pour les boutons et les champs (net, imprimé) ; `6px` pour les panneaux et les images.
- Ombres : aucune, sauf `--cv-shadow-panel` (`0 1px 0 var(--cv-line), 0 18px 40px -28px rgba(31,20,36,.35)`) pour le formulaire d'inscription.
- Filets : 1 px `--cv-line`. Portée : 5 lignes de 1 px espacées de 6 px (`.cv-staff`).

## Composants

- **Boutons** : `.btn-cv` (primaire prune sur ivoire), `.btn-cv-gold` (primaire or sur fond sombre), `.btn-cv-ghost` (contour, secondaire), `.cv-link` (lien discret avec flèche). Survol : teinte plus foncée. Focus : anneau de 3 px (prune sur ivoire, or sur sombre), décalé de 2 px. Désactivé : opacité 0,5, sans survol.
- **Navigation** : barre sombre collante, logo à gauche, liens au centre-droit, bouton « S'inscrire » à droite. Repliée en menu sous 992 px. La page courante porte `aria-current="page"` et un filet or.
- **Liste programme** (`.cv-program`) : numéro romain, titre et détails, séparés par des filets. Remplace les grilles de cartes.
- **Champs** : fond blanc cassé, bordure `--cv-line-strong`, libellé toujours visible au-dessus, message d'erreur en texte sous le champ.
- **Pied de page** : sombre, 4 colonnes (identité, pages, contact, suivre), réduites à 1 colonne sur mobile.

## Images et icônes

- Logo détouré (`assets/img/logo-christ-vi.webp`), posé sur la scène sombre ; jamais sur un fond rose.
- Icônes : Bootstrap Icons uniquement, en trait, à la taille du texte. Pas d'émojis.
- Pas de photos de stock. Quand le centre aura de vraies photos (cours, répétitions, concerts), elles iront dans `assets/img/` en WebP, avec un rayon de 6 px.
