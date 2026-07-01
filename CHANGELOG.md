# Changelog — SebARTian Lecuze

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
