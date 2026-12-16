# Rapport d’audit

Projet : `travail-antonuccio` · 16/12/2026 20:24:13 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261216-200808-standard` · version ?v=2
- Échecs : **0**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (13), souris immobile (1), vitesse (5), captures (1)

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### typographie française (1)

- **typographie française** — `/` — div > h2 > div.fx-ligne-mask:nth-of-type(4) > div.fx-ligne « construire ? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_

### section sans visuel (5)

- **section sans visuel** — `/bureau` — section#fin « Rencontrer le bureau Un premier échange permet de  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#ecrire « Décrire votre projet Trois questions, puis votre m » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/projets` — section#fin « Votre projet n'est pas dans la liste ? Une transfo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/visualisations` — section#pour-qui « Pour qui Les images de cette page ont été réalisée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/visualisations` — section#fin « Une image pour votre concours ? Envoyez les plans  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/bureau` — section#matieres > div.b-matieres-duo:nth-of-type(1) > figure.media.b-matieres-echantillons:nth-of-type(2) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/visualisations` — à 2500 ms (différence 30 %) (films/ouverture-visualisations-1366.png) _(1366×768 film)_

### transition : changement brusque (2)

- **transition : changement brusque** — `/ → /projets` — à 417 ms (différence 20 %) (films/transition-vers-projets-1366.png) _(1366×768 film)_
- **transition : changement brusque** — `/visualisations → /projets` — à 67 ms (différence 31 %) (films/transition-visualisations-vers-projets-1366.png) _(1366×768 film)_

### lien vers une ancre : changement brusque (1)

- **lien vers une ancre : changement brusque** — `/visualisations → /contact#ecrire` — à 67 ms (différence 30 %) (films/ancre-visualisations-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (12.3 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/projets` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-projets-*.png _(1366×768)_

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

- Numéro de version des fichiers : ?v=2
- Journal v2 : 1 étape(s) notée(s), 6 min de travail, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /bureau, /contact, /projets, /visualisations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2453 ms depuis le premier octet
- Ouverture /bureau (1366×768) : 2507 ms depuis le premier octet
- film de l'ouverture /bureau 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2475 ms depuis le premier octet
- Ouverture /projets (1366×768) : 2509 ms depuis le premier octet
- film de l'ouverture /projets 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /visualisations (1366×768) : 2544 ms depuis le premier octet
- film de l'ouverture /visualisations 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2526 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /bureau (390×844) : 2489 ms depuis le premier octet
- Ouverture /contact (390×844) : 2454 ms depuis le premier octet
- Ouverture /projets (390×844) : 2460 ms depuis le premier octet
- Ouverture /visualisations (390×844) : 2489 ms depuis le premier octet
- Bords de l’écran : 345 images d’intro, 32 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /visualisations : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /bureau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /projets : aucune section épinglée ou plein écran.
- Tient dans l'écran /visualisations : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 442, tâche la plus longue 0 ms
- Fluidité /bureau 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 180, tâche la plus longue 0 ms
- Fluidité /projets 1366×768 (molette) : 0 % d'images lentes sur 230, tâche la plus longue 0 ms
- Fluidité /visualisations 1366×768 (molette) : 0 % d'images lentes sur 185, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1117, tâche la plus longue 72 ms
- Fluidité /bureau 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /projets 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /visualisations 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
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
- Vitesse /bureau : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /projets : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /visualisations : 0.25 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
