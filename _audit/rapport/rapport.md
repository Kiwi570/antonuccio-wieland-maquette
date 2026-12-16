# Rapport d’audit

Projet : `antonuccio-wieland-maquette` · 16/12/2026 19:12:19 · 20 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261216-185237-complet` · version ?v=1
- Échecs : **0**
- À regarder : **14**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (13), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-170229-rapide | rapide | toutes | toutes | 50 | 7 | 1 | échecs |
| 20261216-171002-standard | standard | toutes | toutes | 14 | 16 | 1 | échecs |
| 20261216-172740-standard-cible-partiel | standard | /,/projets,/visualisations,/contact | fichiers, mesures, parcours | 1 | 8 | 0 | échecs |
| 20261216-173235-standard-cible-partiel | standard | /projets | fichiers, parcours | 1 | 2 | 0 | échecs |
| 20261216-173353-standard-cible-partiel | standard | /,/projets | fichiers, parcours | 0 | 2 | 0 | complet |
| 20261216-173609-complet-partiel | complet | toutes | mesures, ecran | 0 | 6 | 0 | complet |
| 20261216-174150-standard-cible-partiel | standard | /visualisations | fichiers, mesures | 0 | 3 | 0 | complet |
| **20261216-185237-complet** (celle-ci) | complet | toutes | toutes | 0 | 14 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### typographie française (1)

- **typographie française** — `/` — div > h2 > div.fx-ligne-mask:nth-of-type(4) > div.fx-ligne « construire ? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_

### section sans visuel (5)

- **section sans visuel** — `/bureau` — section#fin « Rencontrer le bureau Un premier échange permet de  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#ecrire « Décrire votre projet Trois questions, puis votre m » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/projets` — section#fin « Votre projet n'est pas dans la liste ? Une transfo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/visualisations` — section#pour-qui « Pour qui Les images de cette page ont été réalisée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/visualisations` — section#fin « Une image pour votre concours ? Envoyez les plans  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/visualisations` — à 2567 ms (différence 30 %) (films/ouverture-visualisations-1366.png) _(1366×768 film)_

### transition : changement brusque (1)

- **transition : changement brusque** — `/visualisations → /projets` — à 100 ms (différence 30 %) (films/transition-visualisations-vers-projets-1366.png) _(1366×768 film)_

### lien vers une ancre : changement brusque (1)

- **lien vers une ancre : changement brusque** — `/visualisations → /contact#ecrire` — à 67 ms (différence 31 %) (films/ancre-visualisations-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/projets` — écran différent à la même position après rechargement (7.8 %), voir comparaisons/rechargement-projets-*.png _(1366×768)_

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
- Journal v1 : 9 étape(s) notée(s), 77 min de travail pour 135 min de budget, 2 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 20 min pour 15 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2433 ms depuis le premier octet
- Ouverture /bureau (1366×768) : 2497 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2482 ms depuis le premier octet
- Ouverture /projets (1366×768) : 2456 ms depuis le premier octet
- Ouverture /visualisations (1366×768) : 2523 ms depuis le premier octet
- Ouverture / (390×844) : 2421 ms depuis le premier octet
- Ouverture /bureau (390×844) : 2504 ms depuis le premier octet
- Ouverture /contact (390×844) : 2494 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /projets (390×844) : 2444 ms depuis le premier octet
- Ouverture /visualisations (390×844) : 2490 ms depuis le premier octet
- bords de l’écran /projets 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /visualisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 326 images d’intro, 26 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /visualisations : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /bureau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /projets : aucune section épinglée ou plein écran.
- Tient dans l'écran /visualisations : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 390, tâche la plus longue 62 ms
- Fluidité /bureau 1366×768 (molette) : 0 % d'images lentes sur 238, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /projets 1366×768 (molette) : 0 % d'images lentes sur 232, tâche la plus longue 0 ms
- Fluidité /visualisations 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 1 % d'images lentes sur 972, tâche la plus longue 51 ms
- Fluidité /bureau 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /projets 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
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
- Vitesse / : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /bureau : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /projets : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /visualisations : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
