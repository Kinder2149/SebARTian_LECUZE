# Changelog — SebARTian Lecuze

## 2026-11-24 — Mise à plat (v7.7, lot 5)
- [STATUT] statut unique En pause

## 2026-11-10 — Tri des projets (lot 5)
- Critères vérifiables à l'écran écrits pour les 6 étapes « Planifiée » du bloc STATUT (PROJET_CONTEXTE.md)

## Session 6 — Août 2026 (refonte architecture + palette)
- Nouvelle nav à 4 onglets (Accueil/Galerie/En savoir+/Contact) ; `commissions.html` et `testimonials.html` supprimées
- Nouvelle page `painting.html` générique (fiche tableau par `?slug=`, flip CSS, profils multiples, lightbox galerie)
- `about.html` reconstruite en 3 blocs alternés photo/texte, textes à la première personne
- Palette clarifiée : vert forêt `#123809` seule couleur principale, blanc en secondaire (décision client)
- Page d'introduction `univers/` (scrollytelling) intégrée comme point d'entrée : `index.html` redirige vers `univers/index.html`, ancienne accueil renommée `accueil.html`
- Nettoyage : ~600 lignes de CSS mort supprimées, 3 `og:image` cassées corrigées, tokens de couleur de `univers/css/style.css` synchronisés

## Session 5 — 3 juillet 2026 (audit + corrections)
- **Bug accueil** : `renderWorksGrid()` (main.js) écrasait la grille vedette de `index.html` (8 tableaux + 24 placeholders au lieu des 3 œuvres). Renderers unifiés dans `js/main.js` (`renderFeaturedGrid` → `#featured-grid`, `renderWorksGrid` → `#works-grid`), scripts inline dupliqués supprimés de `index.html` et `works.html`
- **Bug i18n** : le toggle FR/EN ne re-rendait pas les cartes générées en JS — `applyLang()` re-déclenche désormais les deux grilles et met à jour `<html lang>`
- **Palette** : migration terminée — 15 `rgba(200,151,74,…)` (ambre) → vert sauge, 4 `rgba(28,28,28 / 36,36,36,…)` → vert charcoal, footer `#111111` → `#0C2606`. Tokens `:root` calés sur le vert choisi par le client : `--charcoal: #123809` (échantillonné sur sa palette, carré bas-gauche)
- **Hero** : photo de la serre du Parc de la Tête d'Or intégrée (`asset/serre-tete-dor.jpg`, recadrée/compressée depuis la livraison client)
- **Faux avis supprimés** : les 3 témoignages inventés (dont un contredisant le statut "Disponible" de la Tortue de mer) remplacés par des placeholders "Témoignage à venir" ; la citation de l'accueil remplacée par la vraie citation de Sebastien sur les portraits
- **Formulaires** : contact passé de `action="mailto:" method="post"` (non fiable) à un mailto construit en JS ; newsletter branchée sur un mailto d'inscription
- **Divers** : domaine/email `sebastianlecuze.art` → `sebastienlecuze.art`, © 2026, og:description works "7"→"8 peintures", `og:image` en URL absolues, favicon SVG ajouté, liens sociaux factices retirés, `.gitignore` créé (`graphify-out/`, `.claude/`)

## Session 4 — Juillet 2026
- `data/paintings.js` réécrit intégralement : mapping image→tableau corrigé, 8ème tableau ajouté (Portrait — Mère et enfant, `1782477015170.jpg`)
- Tableau 7 identifié comme "Dualité" (portrait), pas Kata Tjuta — image `1782477208988.jpg` déplacée vers id:1
- Hero `index.html` : image corrigée vers le vrai Kata Tjuta (`1782477208988.jpg`)
- Section éditoriale `index.html` : image corrigée vers le vrai Saule Pleureur (`1782477015244.jpg`)
- `1782477015170.jpg` (tableau orphelin signalé session 1) désormais référencé

## Session 3b — Juillet 2026
- Hero : placeholder remplacé par la photo Kata Tjuta (`1782476758958.jpg`) — serre de Tête d'Or à intégrer dès livraison HD par le client

## Session 3 — Juillet 2026
- Hero : image remplacée par un placeholder dégradé vert atmosphérique (`.hero-bg-placeholder`) en attente de la photo de la serre de Tête d'Or
- Section œuvres en vedette : texture botanique SVG inline ajoutée (feuilles très subtiles, opacité ≤ 0.05)
- Nouvelle section éditoriale nature (`section-nature-editorial`) insérée entre "À propos" et "Commandes" sur `index.html` — photo Saule Pleureur à gauche, citation à droite
- Clés bilingues `nature_editorial_title` et `nature_editorial_quote` ajoutées dans `js/lang.js` (FR + EN)

## Session 2 — Juillet 2026
- Remplacement de la palette charcoal/amber par une palette verte dans `css/style.css` (8 tokens `:root` mis à jour, noms inchangés)
- Image hero remplacée par le paysage australien Kata Tjuta (`index.html`)
- Réordonnancement des tableaux en vedette : les natures apparaissent en premier (`index.html`)

## Session 1 — Juin 2026
- Création des 4 pages du site : `works.html` (galerie filtrée), `commissions.html` (processus + FAQ accordéon), `about.html` (biographie + piliers), `contact.html` (formulaire mailto)
- Ajout de la classe utilitaire `.marquee-page-top` dans `css/style.css` pour le marquee en haut de `commissions.html`
- Toutes les pages s'appuient sur le design system existant (`css/style.css`, `js/lang.js`, `js/main.js`, `data/paintings.js`) sans modification du contenu visible de `index.html`
