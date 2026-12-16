# Antonuccio Wieland Architectes · maquette v2

Maquette de démonstration du futur site du bureau, à partir de www.aw-ar.ch (relevé du 16 décembre 2026).
Adresse prévue : https://antonuccio-wieland-maquette.vercel.app

## Pages
- **Accueil** : la table des vingt projets (chaque volume a pour base la surface de plancher du projet, à la même échelle ; on la fait tourner, on touche un volume pour lire sa fiche), trois réalisations, le métier, les concours, les visualisations, les chantiers en cours (jours comptés à la date du jour), les associés, l'appel final.
- **Projets** : index filtrable des 20 projets, fiche de chaque projet ouvrable par son lien (`/projets#p-tope`), total des surfaces de la sélection, dessins du bureau.
- **Le bureau** : associés, équipe, métier, formations, matières, histoire du bureau.
- **Visualisations** : les 11 mandats d'images pour d'autres bureaux, galerie avec visionneuse (`/visualisations#image-3`).
- **Contact** : coordonnées, formulaire simulé (type de projet prérempli par `?type=visualisation`), schéma d'accès.
- **404** aux couleurs du bureau.

## À fournir par le client (à compléter)
- Mentions légales : à compléter (raison sociale complète, adresse, IDE CHE-176.143.744 TVA, responsable de la publication).
- Politique de confidentialité (nLPD) : à compléter.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse publiée par Vercel, vérifiée le 16 décembre 2026).
- Logo vectoriel officiel : le mot-symbole « a·w·ar » a été redessiné d'après la photo de la vitrine et la tablette ; fournir le fichier d'origine.
- Photos des projets sans image dans la maquette (une axonométrie de leur volume les remplace) : 201_CHAV, 207_POCH, 206_IMBA, 213_MAVE, 218_CAMA, 228_BAME, 221_RESO, 214_JAVA.
- Photos et données du chantier 232_GRIM (Montreux) : absent de la page Projets du site actuel.
- Correspondance précise entre chaque visualisation et son mandat (la galerie n'attribue aucune image à un projet, faute d'information).
- Profil PILOTI exact (le lien mène à l'accueil de piloti-sia.ch).
- Portraits d'Elena Brusseleers et d'Amandine Chessex, si le bureau le souhaite.

## Incohérences du site actuel à corriger
- Titre de l'accueil « Montreux » alors que le bureau est Place de l'Ancien-Port 2 à Vevey ; la page Nous cite aussi l'avenue des Alpes 33, 1820 Montreux.
- 219_BABL : « VB 24 721 m² » (un volume s'exprime en m³ ; la maquette affiche m³).
- 208_BEPU (projets) et 209_BEPU (news).
- Brusseleers (Nous) et Brusselers (news).
- Statut « Fermé » sur la page Projets : affiché « Terminé » dans la maquette, à confirmer.

## Pages du site actuel non reprises (possibles en v2)
- News : les 25 actualités datées (reprises en partie sur l'accueil et la page Le bureau).

## Crédits des images
- Les photos, rendus et dessins viennent du site actuel du bureau.
- Une image générée par IA : la planche des matériaux de la page Le bureau, marquée « Illustration générée ». Garder cette mention sur le site final, ou remplacer l'image par une vraie photo d'échantillons.

## À retirer à la mise en ligne définitive
- `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`).
- Le formulaire simulé (le brancher sur un vrai service d'envoi).
- Les mentions « à compléter » du pied de page, une fois les textes légaux fournis.

## Technique
Site statique généré : `node outils/generer.mjs` (sources dans `donnees/` et `source/`), images par le pipeline de la bibliothèque (`plan-images.json`), audit dans `_audit/`. Ne jamais modifier les pages `.html` à la main.
