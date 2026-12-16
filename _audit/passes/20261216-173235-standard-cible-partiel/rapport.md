# Rapport d’audit

Projet : `antonuccio-wieland-maquette` · 16/12/2026 17:33:36 · 1 min · 1 page(s) · audit standard ciblé sur /projets (étapes : fichiers, parcours)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261216-173235-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (2), liens vers la page en cours (1), changements de hauteur (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-170229-rapide | rapide | toutes | toutes | 50 | 7 | 1 | échecs |
| 20261216-171002-standard | standard | toutes | toutes | 14 | 16 | 1 | échecs |
| 20261216-172740-standard-cible-partiel | standard | /,/projets,/visualisations,/contact | fichiers, mesures, parcours | 1 | 8 | 0 | échecs |
| **20261216-173235-standard-cible-partiel** (celle-ci) | standard | /projets | fichiers, parcours | 1 | 2 | 0 | échecs |

## Échecs

### positions non recalculées après un changement de hauteur (1)

- **positions non recalculées après un changement de hauteur** — `/projets` — Tous 20 — décalage de 7 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/projets` — écran différent à la même position après rechargement (7.8 %), voir comparaisons/rechargement-projets-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 45 min de travail pour 90 min de budget, 2 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 20 min pour 15 prévues.
- Audit standard : étapes lourdes sur /projets.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/projets --seulement=fichiers,parcours
```
