# Rapport d’audit

Projet : `antonuccio-wieland-maquette` · 16/12/2026 17:26:19 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **14 échec(s)**
- Passe : `20261216-171002-standard` · version ?v=1
- Échecs : **14**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (13), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-170229-rapide | rapide | toutes | toutes | 50 | 7 | 1 | échecs |
| **20261216-171002-standard** (celle-ci) | standard | toutes | toutes | 14 | 16 | 1 | échecs |

## Échecs

### zone tactile sous 44 px (4)

- **zone tactile sous 44 px** — `/` — div.table-cadre:nth-of-type(2) > div.table-outils:nth-of-type(2) > div.tourner:nth-of-type(2) > button.tourner-b:nth-of-type(1) « Tourner la table vers la gauche » — 38 × 44 px _(768×1024 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.table-cadre:nth-of-type(2) > div.table-outils:nth-of-type(2) > div.tourner:nth-of-type(2) > button.tourner-b.tourner-b--texte:nth-of-type(2) « ‹ » — 38 × 44 px _(768×1024 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.table-cadre:nth-of-type(2) > div.table-outils:nth-of-type(2) > div.tourner:nth-of-type(2) > button.tourner-b.tourner-b--texte:nth-of-type(3) « › » — 38 × 44 px _(768×1024 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.table-cadre:nth-of-type(2) > div.table-outils:nth-of-type(2) > div.tourner:nth-of-type(2) > button.tourner-b:nth-of-type(4) « Tourner la table vers la droite » — 38 × 44 px _(768×1024 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_

### texte coupé (1)

- **texte coupé** — `/projets` — section#debut > div.conteneur.p-ouv-grille:nth-of-type(1) > p.p-vingt > span.p-vingt-n « 20 » — coupé par section#debut « 20 Index des projets Vingt projets depuis 2019. Pa » _(1366×768 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/visualisations` — div.v-ouv-panneau.conteneur > div.v-ouv-texte > p.v-actions:nth-of-type(3) > a.bouton « Demander une visualisation » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/visualisations` — div.v-ouv-panneau.conteneur > div.v-ouv-texte > p.v-actions:nth-of-type(3) > span.v-info « 11 mandats, du Valais à Fribourg » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_

### image non chargée (1)

- **image non chargée** — `/visualisations` — section#galerie > div.visionneuse:nth-of-type(2) > figure.visionneuse-cadre > img _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### débordement horizontal (1)

- **débordement horizontal** — `/` — page large de 407 px — largeurs : 400 px _(balayage 320–1920 normal)_

### clavier (1)

- **clavier** — `/contact` — input «  » — le focus arrive sur un élément caché _(1366×768)_

### positions non recalculées après un changement de hauteur (4)

- **positions non recalculées après un changement de hauteur** — `/projets` — Tous 20 — décalage de 10 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/projets` — Réalisations 13 — décalage de 10 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/projets` — Concours et mandats 7 — décalage de 10 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/projets` — En cours 2 — décalage de 6 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (5)

- **section sans visuel** — `/bureau` — section#fin « Rencontrer le bureau Un premier échange permet de  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#ecrire « Décrire votre projet Trois questions, puis votre m » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/projets` — section#fin « Votre projet n'est pas dans la liste ? Une transfo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/visualisations` — section#pour-qui « Pour qui Les images de cette page ont été réalisée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/visualisations` — section#fin « Une image pour votre concours ? Envoyez les plans  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/visualisations` — div.v-ouv-panneau.conteneur > div.v-ouv-texte > p.v-actions:nth-of-type(3) > span.v-info « 11 mandats, du Valais à Fribourg » _(320×568 sansJs)_

### ouverture : changement brusque (2)

- **ouverture : changement brusque** — `/` — à 2267 ms (différence 23 %) (films/ouverture-1366.png) _(1366×768 film)_
- **ouverture : changement brusque** — `/visualisations` — à 2567 ms (différence 30 %) (films/ouverture-visualisations-1366.png) _(1366×768 film)_

### transition : changement brusque (2)

- **transition : changement brusque** — `/ → /projets` — à 502 ms (différence 31 %) (films/transition-vers-projets-1366.png) _(1366×768 film)_
- **transition : changement brusque** — `/visualisations → /projets` — à 67 ms (différence 31 %) (films/transition-visualisations-vers-projets-1366.png) _(1366×768 film)_

### lien vers une ancre : changement brusque (1)

- **lien vers une ancre : changement brusque** — `/visualisations → /contact#ecrire` — à 67 ms (différence 30 %) (films/ancre-visualisations-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/projets` — écran différent à la même position après rechargement (7.6 %), voir comparaisons/rechargement-projets-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 3 % d'images de plus de 50 ms _(390×844 défilement au doigt, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — div.images-piste — rangee-images : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/projets` — div.p-bande-piste — bande-photos : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 45 min de travail pour 90 min de budget, 2 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 20 min pour 15 prévues.
- Audit standard : étapes lourdes sur /, /bureau, /contact, /projets, /visualisations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2501 ms depuis le premier octet
- Ouverture /bureau (1366×768) : 2515 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2495 ms depuis le premier octet
- Ouverture /projets (1366×768) : 2493 ms depuis le premier octet
- Ouverture /visualisations (1366×768) : 2526 ms depuis le premier octet
- film de l'ouverture /visualisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2502 ms depuis le premier octet
- Ouverture /bureau (390×844) : 2529 ms depuis le premier octet
- film de l'ouverture /bureau 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2478 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /projets (390×844) : 2444 ms depuis le premier octet
- Ouverture /visualisations (390×844) : 2465 ms depuis le premier octet
- bords de l’écran /contact 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /visualisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 358 images d’intro, 29 de voile et 132 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /visualisations : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /bureau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /projets : aucune section épinglée ou plein écran.
- Tient dans l'écran /visualisations : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 3 % d'images lentes sur 363, tâche la plus longue 89 ms
- Fluidité /bureau 1366×768 (molette) : 0 % d'images lentes sur 240, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 177, tâche la plus longue 0 ms
- Fluidité /projets 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 53 ms
- Fluidité /visualisations 1366×768 (molette) : 0 % d'images lentes sur 184, tâche la plus longue 0 ms
- Fluidité /bureau 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /projets 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /visualisations 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /bureau 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /projets 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /visualisations 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /bureau 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /projets 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /visualisations 390×844 : 4 section(s) sur 4 bougent au défilement
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /bureau : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /projets : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /visualisations : 0.29 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/projets,/visualisations,/contact --seulement=fichiers,mesures,parcours
```
