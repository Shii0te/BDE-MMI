# BDE MMI – IUT de Laval

Refonte du site du **BDE MMI de l'IUT de Laval** (Le Mans Université).
Le site actuel est en ligne sur <https://bdemmi-laval.page.gd> (PHP et MySQL, sur un hébergement gratuit). Ce dépôt contient sa nouvelle version.

**Périmètre : refonte graphique et technique, à fonctionnalités équivalentes.** Les pages et les fonctionnalités de l'ancien site sont reprises telles quelles. La refonte ne change pas ce que fait le site (boutique, formulaire de contact, etc.) : ces choix pourront être faits plus tard, si le BDE en a besoin.

> **Statut : en cours de développement.** Pour l'instant, seule la partie front-end (HTML / CSS) est en chantier. Le choix des technologies back-end et de l'hébergement viendra dans un second temps.

---

## Objectifs de la refonte

- Repartir sur une base propre, sans framework, pour bien maîtriser le HTML et le CSS.
- Proposer un design plus soigné, avec l'identité visuelle du BDE (mascotte Walid, couleurs, typographie).
- Avoir un site pensé **mobile first**, qui reste agréable de l'iPhone au grand écran.
- Refaire le back-end (gestion des événements et de leurs photos) avec les mêmes fonctionnalités que l'ancien site.

## L'ancien site en bref

Le code de l'ancien site (PHP + MySQL, hébergé sur InfinityFree) sert de référence fonctionnelle : la refonte en reprend le contenu et les fonctionnalités. Il n'est pas dans ce dépôt.

| Page | Contenu | Dynamique ? |
| --- | --- | --- |
| Accueil (`index.php`) | Titre, mascotte, présentation du BDE, vidéo de l'équipe, événements mis en avant (6 maximum, l'image change au survol), contact | Oui : événements « en avant » lus en base |
| À propos (`a-propos.html`) | Présentation du BDE, mission, équipe d'une douzaine de membres (photo qui change au survol), vidéo de présentation | Non : tout est écrit en dur |
| Événements (`evenements.php`) | Liste de tous les événements, filtres Tous / À venir / Passés | Oui : filtrage côté serveur |
| Détail (`event.php?id=…`) | Titre, date, description, galerie photo avec lightbox | Oui |
| Boutique (`boutique.html`) | Présentation, galerie des 4 sweats (noir, blanc, bleu, vert) avec lightbox | Non : vitrine des produits disponibles. La commande se fait en physique ou via Instagram |
| Contact (`contact.html`) | Email, Instagram, formulaire, mascotte | Le formulaire n'est relié à aucun traitement, le site n'étant plus utilisé. Il est conservé dans la refonte, en attendant de savoir s'il servira |
| Admin (`admin/`) | Connexion, ajout, modification et suppression d'événements, bouton « mettre en avant », galerie d'images | Oui |

**JavaScript existant** : menu burger, mascotte qui flotte, changement d'image au survol, lightbox, filtres d'événements.

**Base de données existante** : deux tables.
- `events` : `id`, `slug`, `title`, `description`, `date_event`, `is_published`, plus `is_featured` (utilisé par le code).
- `event_images` : `id`, `event_id`, `path`, `sort_order`, plus `is_cover` (utilisé par le code).

Les colonnes `is_featured` et `is_cover` sont utilisées par les pages mais absentes du script d'installation : le schéma est à reprendre proprement.

## Pages de la refonte

| Page | Fichier | État |
| --- | --- | --- |
| Accueil | `index.html` | En cours |
| À propos | `a-propos` | À faire |
| Événements | `evenements` | À faire |
| Détail d'un événement | `evenement.html?id=…` | À faire |
| Boutique | `boutique` | À faire |
| Contact | `contact` | À faire |
| Administration | à définir | À faire |

Les liens sont déjà présents dans la navigation. Les noms définitifs des fichiers et des URL seront fixés avec le choix du back-end.

## Stack actuelle

- **HTML5** et **CSS3** (variables CSS, `clamp`, grid et flex, pseudo-éléments, `@keyframes`).
- Aucune dépendance et aucune étape de build.
- **Polices** (Google Fonts) : [Poppins](https://fonts.google.com/specimen/Poppins) pour le texte, [Modak](https://fonts.google.com/specimen/Modak) pour les titres.

## Structure du projet

```
BDE-MMI/
├── index.html        # Page d'accueil
├── reset.css         # Reset CSS (chargé avant style.css)
├── style.css         # Styles du site (mobile first)
└── assets/
    ├── decor/        # Fonds et éléments décoratifs (bg, badge, polaroid, panneau…)
    ├── evenements/   # Visuels des événements (afterwork, WEI, parrainage…)
    ├── icons/        # Icônes
    ├── logo/         # Logos (Walid, MMI)
    ├── SVG/          # Illustrations et pictogrammes en SVG (couronne, trait, etc.)
    ├── video/        # Vidéos
    └── visuels/      # Visuels principaux (mascotte, logo de l'université)
```

## Lancer le site en local

Il n'y a rien à installer : le site est statique.

1. Ouvrir le dossier dans un éditeur (par exemple VS Code).
2. Lancer l'extension **Live Server** (clic droit sur `index.html`, puis « Open with Live Server »).
3. Le site s'ouvre sur `http://127.0.0.1:5500/`.

Ouvrir directement `index.html` dans le navigateur fonctionne aussi : tous les chemins des fichiers (CSS, images, icône) sont relatifs. Les liens du menu vers les autres pages (`./a-propos`, etc.) ne fonctionneront qu'une fois ces pages créées, et avec un serveur local tant qu'ils n'ont pas d'extension `.html`.

Pour tester sur un téléphone, le plus simple est de passer par un tunnel (par exemple les ports transférés de VS Code) ou par l'adresse IP locale de l'ordinateur.

## Conventions CSS

- **Mobile first** : les styles de base ciblent le mobile, puis on ajoute `@media (min-width: …)`.
- **Points de rupture** : `768px`, `1024px`, `1280px` et `1536px`.
- **Variables** dans `:root` :
  - couleurs : `--accent`, `--blanc`, `--bleu`, `--creme` ;
  - dégradés : `--degrade-vert`, `--degrade-bleu` ;
  - ombres : `--shadow` (box-shadow), `--text-shadow` (texte), `--drop-shadow` (filtre sur SVG).
- **Unités** :
  - `rem` pour les tailles de police et la mise en page ;
  - `em` pour ce qui doit suivre la taille du texte (boutons, décorations du titre) ;
  - `px` pour les bordures et les `border-radius`.
- **Boutons** : une classe de base `.btn`, plus une variante de couleur (`.btn-vert`, `.btn-blanc`).
- Le reset (`reset.css`) se charge toujours **avant** `style.css`.

## Feuille de route

### Front-end
- [x] Reset et variables de design
- [x] En-tête et navigation (menu burger sur mobile)
- [x] Section d'accueil (titre, mascotte, boutons)
- [x] Liste des prochains événements (maquette statique)
- [ ] Comportement du menu mobile (JavaScript)
- [ ] Pages À propos, Événements, Boutique et Contact
- [ ] Pied de page
- [ ] Accessibilité : textes alternatifs, contrastes, navigation au clavier, `lang="fr"`
- [ ] Optimisation des images (le fond `bg.png` pèse plus de 2 Mo) et des polices

### Back-end et hébergement
- [ ] **Choix de la technologie back-end** (à définir)
- [ ] Modèle de données : reprendre `events` et `event_images` avec un schéma complet (publié, mis en avant, image de couverture)
- [ ] Espace d'administration des événements, comme avant : connexion, ajout, modification, suppression, mise en avant, galerie d'images
- [ ] Reprise des contenus de l'ancien site (événements, photos, vidéo d'équipe)
- [ ] Formulaire de contact : conservé tel quel dans la refonte, sans traitement pour l'instant
- [ ] Optimisation des images envoyées (certaines photos de l'ancien site dépassent 9 Mo)
- [ ] **Hébergement sur serveur personnel** : serveur web, HTTPS, nom de domaine, sauvegardes
- [ ] Déploiement simple (par exemple via Git)

## À décider plus tard

- La technologie back-end : rester sur PHP et MySQL, ou changer.
- Le détail de l'hébergement sur serveur personnel.

## Points d'attention

- Les photos de l'équipe et des événements montrent des personnes : penser aux mentions légales et au consentement (RGPD).

## Versionnement

Le projet est géré avec **Git** (branche `main`).

## Licence et crédits

À définir. Les logos, la mascotte et les visuels appartiennent au BDE MMI et à l'IUT de Laval, et ne sont pas réutilisables sans accord.
