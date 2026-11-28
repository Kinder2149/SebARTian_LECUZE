# PROJET_CONTEXTE — SebARTian Lecuze

## STATUT — fait foi pour les statuts (lu par Pilotage et par le tableau de mission)

```
STATUT DU PROJET : En pause
MISSION : V1 du site — En attente (mise en pause du projet le 2026-11-24, mise à plat v7.7 : limite de 5 projets actifs)
  Étape : Vrai email du client à câbler — Planifiée — critère : sur la page Contact, le bouton d'envoi ouvre un message adressé à l'email réel du client (plus contact@sebastienlecuze.art), visible dans la fenêtre de messagerie
  Étape : Photos et textes définitifs — Planifiée — critère : sur Accueil et En savoir +, plus aucun badge « Texte temporaire » et les photos affichées sont celles de l'artiste ; en Galerie, plus aucun titre « [à confirmer] »
  Étape : Descriptions, mots de l'artiste et prix par tableau — Planifiée — critère : en ouvrant chacun des 8 tableaux depuis la Galerie, la fiche montre une description, un mot de l'artiste et un prix propres au tableau (plus de texte générique)
  Étape : SEO anglais réel (pages statiques + hreflang) — Planifiée — critère : une adresse de page en anglais s'ouvre directement avec son texte en anglais, sans passer par le bouton FR/EN ; le code source de chaque page montre les balises hreflang FR et EN
  Étape : Liens Instagram/Facebook réels — Planifiée — critère : en bas de page, un clic sur l'icône Instagram (et Facebook si le client en a un) ouvre le vrai compte du client ; sans compte, aucune icône n'est affichée
  Étape : Initialiser graphify-out/ — Planifiée — critère : le dossier graphify-out/ existe dans le projet avec un fichier GRAPH_REPORT.md lisible (décision de Kinder, R28)
IDÉES PARQUÉES :
  (aucune)
```
*(Bloc ajouté le 2026-10-30, validé par Kinder. Nom de la mission tiré des « Contraintes V1 ».)*

## 1. Client
Sebastien Lecuze — peintre à l'huile, Lyon, France.
Spécialités : nature et portraits. Style : coup de pinceau très lisse, fort contraste, lumière centrale.

## 2. Objectif du site
Site stratégique (pas un simple portfolio) — établir la confiance, guider vers une demande de renseignements ou une commande privée. Bilingue FR / EN.

## 3. Modèle de référence
jasmineveronique.art — Structure entonnoir : Accueil → Œuvres → Commandes → Contact

## 4. Design system (figé)
- Fond : `#123809` (vert forêt, couleur principale — choix client) / `#1C1A16` / `#26221C` (fonds intermédiaires neutres)
- Texte : `#F5F2EC` (cream) / `#C8C4BA` (cream-muted)
- Secondaire : blanc (`--amber` = `#F5F2EC`) — **pas de couleur non-verte imposée** : le site est volontairement réduit à vert + blanc, décision client explicite
- Tertiaire : `#7A8C7A` (muted)
- Titres : Playfair Display (400, italic) — Corps : DM Sans (300, 400, 500)
- Style plat/minimaliste : rayons de coin discrets (2px), pas d'ombres portées, boutons en liens soulignés plutôt qu'en pilules pleines
- Padding desktop : `9rem 6rem` / mobile ≤960px : `5rem 2rem`
- Zéro fond blanc plein, zéro animation complexe

## 5. Structure du projet
```
index.html              → redirection immédiate vers univers/index.html (point d'entrée du site)
univers/                → page d'introduction scrollytelling — intégrée au parcours (plus un prototype)
  index.html
  css/style.css         → design system propre à l'intro, tokens synchronisés avec css/style.css racine
  js/lang.js, js/main.js
accueil.html            → page d'accueil réelle du site (nav "Accueil", ex-index.html)
works.html               → galerie (filtres Tout/Nature/Portraits/Animaux, œuvre en avant, grille 3/ligne)
painting.html            → fiche tableau générique, pilotée par ?slug=... (data/paintings.js)
about.html               → page "En savoir +", 3 blocs alternés photo/texte
contact.html              → formulaire mailto (V1 sans backend)
css/style.css             → design system complet du site principal (hors univers/)
js/lang.js                → système bilingue FR/EN (data-key)
js/main.js                → nav scroll, filtres galerie, lightbox, flip tableau, reveal, formulaires
data/paintings.js         → tableaux (objets JS) — titres/catégories/prix actuellement en placeholder, à confirmer avec le client
asset/                    → photos (œuvres + photos de l'artiste)
```
Parcours utilisateur : `index.html` → `univers/` (intro) → CTA → `accueil.html` → navigation classique (Galerie / En savoir + / Contact).

## 6. Contraintes V1
- ❌ Paiement intégré
- ❌ CMS / admin
- ❌ Backend / base de données
- ❌ Framework JS (vanilla uniquement)
- ❌ Animations complexes (GSAP, canvas, parallax)
- ❌ Pages supplémentaires

## 7. Asset photos
8 fichiers JPG dans `asset/`. Le fichier `1782477015170.jpg` est présent dans le dossier mais non référencé dans `paintings.js` (à identifier avec le client si nécessaire).

## 8. Sessions

### Session 1 — Juin 2026
**Réalisé** : Création complète des 4 pages secondaires (`works.html`, `commissions.html`, `about.html`, `contact.html`) à partir du design system et des composants partagés déjà en place. Ajout de `.marquee-page-top` dans le CSS. Build opérationnel — toutes les pages s'ouvrent sans erreur.
**À faire** : Ajouter les photos de l'artiste dans `asset/` quand disponibles (placeholder actif sur `about.html`). Identifier le tableau correspondant à `1782477015170.jpg`. Intégration éventuelle d'un service de formulaire (Netlify Forms, Formspree) en V2.

### Session 2 — Juillet 2026
**Réalisé** : Refonte palette — 8 tokens CSS remplacés par une palette verte (fond vert très foncé, accent vert sauge). Image hero changée vers le paysage australien Kata Tjuta. Réordonnancement des tableaux en vedette pour afficher les natures en priorité. Aucune modification de structure HTML, JS ou pages secondaires — la propagation est automatique via les variables CSS.
**À faire** : Idem session 1 (photos artiste, identification tableau orphelin, formulaire V2).

### Session 3 — Juillet 2026
**Réalisé** : Hero converti en placeholder dégradé vert (`.hero-bg-placeholder`) — la photo serre de Tête d'Or remplacera le div quand disponible. Texture botanique SVG inline ajoutée sur la section œuvres en vedette. Nouvelle section éditoriale nature insérée sur `index.html` avec la photo Saule Pleureur et une citation bilingue. Clés FR/EN ajoutées dans `lang.js`.
**À faire** : Remplacer le placeholder hero par la photo HD serre de Tête d'Or quand livrée.

### Session 5 — 3 juillet 2026
**Réalisé** : Audit complet + corrections. Renderers de grilles unifiés dans `main.js` (fix du grid accueil écrasé et du double rendu works) ; toggle FR/EN re-rend les cartes et met à jour `<html lang>` ; migration palette terminée (plus aucune couleur de l'ancienne palette ambre/charcoal en dur, base vert forêt `#123809` échantillonnée sur la palette du client) ; hero = photo serre Tête d'Or (`asset/serre-tete-dor.jpg`) ; faux témoignages remplacés par des placeholders + citation authentique de l'artiste sur l'accueil ; formulaires contact/newsletter en mailto JS ; domaine corrigé en `sebastienlecuze.art` ; favicon, og:image absolues, © 2026, `.gitignore`.
**À faire** : Vrai email du client (remplace `contact@sebastienlecuze.art`, câblé dans main.js + HTML) ; vrais témoignages ; photos de l'artiste ; vues détail/encadrée par tableau ; dimensions "Portrait — Mère et enfant" ; catégorie de "Immersion" à confirmer (classé nature, représente un plongeur) ; SEO EN réel (pages statiques + hreflang) en V2 ; liens Instagram/Facebook réels si existants.

### Session 4 — Juillet 2026
**Réalisé** : `data/paintings.js` réécrit intégralement avec le mapping image→tableau correct (identifications visuelles confirmées par le client). 8ème tableau "Portrait — Mère et enfant" (`1782477015170.jpg`) ajouté — le tableau orphelin signalé en session 1 est désormais référencé. Hero et section éditoriale `index.html` corrigés avec les bonnes images (Kata Tjuta et Saule Pleureur). Les filtres Nature/Portraits sur `works.html` sont désormais exacts.
**À faire** : Remplacer le hero par la photo serre Tête d'Or dès livraison. Confirmer les dimensions de "Portrait — Mère et enfant".

## 9. Session 6 — Août 2026 : refonte architecture + palette
**Réalisé :** Refonte complète demandée par le client — nouvelle nav à 4 onglets (Accueil/Galerie/En savoir+/Contact), suppression de `commissions.html` et `testimonials.html`. Nouvelle page `painting.html` générique (fiche tableau par `?slug=`, flip CSS, profils multiples, lightbox galerie). Page `about.html` reconstruite en 3 blocs alternés photo/texte, textes à la première personne. Palette clarifiée : le vert forêt `#123809` reste l'unique couleur principale, la couleur secondaire est désormais le blanc (plus aucune autre teinte, décision client explicite après plusieurs itérations ratées sur une couleur secondaire colorée). Page d'introduction `univers/` (scrollytelling, précédemment un prototype orphelin) intégrée comme point d'entrée officiel du parcours : `index.html` redirige vers `univers/index.html`, l'ancienne page d'accueil renommée `accueil.html`. Nettoyage : ~600 lignes de CSS mort supprimées, 3 `og:image` cassées corrigées, tokens de couleur de `univers/css/style.css` synchronisés avec le style principal.

**À faire (backlog agrégé) :**
1. Vrai email du client à câbler (remplace `contact@sebastienlecuze.art` dans `main.js` + HTML).
2. Photos et textes définitifs — actuellement placeholders signalés par un badge "Texte temporaire" sur `accueil.html`/`about.html`, et titres/catégories/prix `[à confirmer]` dans `data/paintings.js` (le mapping image→tableau a été refait sur de nouveaux fichiers photo, aucune identification client encore confirmée).
3. Descriptions, mots de l'artiste et prix par tableau à rédiger (`painting.html`, actuellement placeholders génériques dans `paintings.js`).
4. SEO EN réel (pages statiques + hreflang) — prévu en V2, pas fait.
5. Liens Instagram/Facebook réels si le client en a.
6. Pas de `graphify-out/` — non initialisé ; à considérer si le projet grossit encore.
