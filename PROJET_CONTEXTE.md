# PROJET_CONTEXTE — SebARTian Lecuze

## 1. Client
Sebastien Lecuze — peintre à l'huile, Lyon, France.
Spécialités : nature et portraits. Style : coup de pinceau très lisse, fort contraste, lumière centrale.

## 2. Objectif du site
Site stratégique (pas un simple portfolio) — établir la confiance, guider vers une demande de renseignements ou une commande privée. Bilingue FR / EN.

## 3. Modèle de référence
jasmineveronique.art — Structure entonnoir : Accueil → Œuvres → Commandes → Contact

## 4. Design system (figé)
- Fond : `#1C1C1C` / `#242424` / `#2E2E2E`
- Texte : `#F5F0E8` (cream) / `#C4BDB0` (muted)
- Accent : `#C8974A` (amber) / `#D4A862` (amber-light)
- Tertiaire : `#8A8076` (muted)
- Titres : Playfair Display (400, 600, italic)
- Corps : DM Sans (300, 400, 500)
- Padding desktop : `7rem 4.5rem` / mobile ≤960px : `5rem 2rem`
- Zéro fond blanc, zéro animation complexe

## 5. Structure du projet
```
css/style.css          → design system complet
js/lang.js             → système bilingue FR/EN (data-key)
js/main.js             → nav scroll, filtres galerie, scroll reveal, FAQ accordéon, marquee
data/paintings.js      → 7 tableaux (objets JS)
asset/                 → 8 photos JPG des tableaux
index.html             → page d'accueil VALIDÉE — ne pas modifier le contenu visible
works.html             → galerie complète avec filtres (tout / nature / portraits)
commissions.html       → page commandes (marquee + hero + rareté + process 4 étapes + CTA + FAQ)
about.html             → biographie + portraits + 3 piliers + CTA
contact.html           → formulaire mailto (V1 sans backend)
```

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
