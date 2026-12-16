/* Le bureau : ouverture scindée (texte et portrait des associés), les associés et l'équipe, le métier et les formations,
   les matières, l'histoire du bureau (le point qui déménage), appel court. */
import { html } from '../../outils/gabarit.mjs';
import { photo } from '../gabarits/outils.mjs';

export const page = { cle: 'bureau', fichier: 'bureau', imagePartage: 'associes-1280.webp' };

export default (c) => html`
<section class="b-ouv conteneur" id="debut">
  <div class="b-ouv-texte">
    <p class="surtitre">${c.t('bureau.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('bureau.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('bureau.texte')}</p>
    <p class="b-actions">${c.lien('contact', { ancre: 'ecrire', classe: 'bouton', texte: c.t('bureau.action'), attrs: 'data-action-principale' })}<span data-info-cle class="b-info">${c.t('bureau.info')}</span></p>
  </div>
  ${photo(c, 'associes-duo', { priorite: true, classe: 'b-ouv-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-iris-centre data-effet="volet-portrait"' })}
</section>

<section class="b-associes conteneur" id="associes">
  <div class="b-duo" data-anime="cascade">
    ${['alyssa', 'fabian'].map((k) => html`<article class="b-carte">
      <p class="b-carte-role">${c.t(`bureau.${k}.role`)}</p>
      <h2>${c.t(`bureau.${k}.nom`)}</h2>
      <p>${c.t(`bureau.${k}.texte`)}</p>
      <p><a class="b-tel" href="tel:${c.s(`bureau.${k}.telLien`)}">${c.t(`bureau.${k}.tel`)}</a></p>
    </article>`)}
  </div>
  <div class="b-equipe">
    ${photo(c, 'associes-travail', { classe: 'b-equipe-media', ratio: '16 / 10', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <h3 data-anime>${c.t('bureau.equipeTitre')}</h3>
      <p data-anime>${c.t('bureau.equipeTexte')}</p>
      <ul class="b-liste" data-anime="cascade"><li>${c.t('bureau.elena')}</li><li>${c.t('bureau.amandine')}</li></ul>
    </div>
  </div>
</section>

<section class="b-metier fond-carton" id="metier">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('bureau.metierTitre')}</h2>
    <div class="b-metier-grille" data-anime="cascade">
      <article>${photo(c, 'maquette-reelle', { classe: 'b-metier-media', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 25vw' })}<h3>${c.t('accueil.metier.faisabilite.titre')}</h3><p>${c.t('accueil.metier.faisabilite.texte')}</p></article>
      <article>${photo(c, 'dessin-coupe', { classe: 'b-metier-media b-metier-dessin', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 25vw' })}<h3>${c.t('accueil.metier.projet.titre')}</h3><p>${c.t('accueil.metier.projet.texte')}</p></article>
      <article>${photo(c, 'chantier-demolition', { classe: 'b-metier-media', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 25vw' })}<h3>${c.t('accueil.metier.chantier.titre')}</h3><p>${c.t('accueil.metier.chantier.texte')}</p></article>
      <article>${photo(c, 'viz-05', { classe: 'b-metier-media', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 25vw' })}<h3>${c.t('accueil.metier.images.titre')}</h3><p>${c.t('accueil.metier.images.texte')}</p></article>
    </div>
    <div class="b-formations">
      <h3 data-anime>${c.t('bureau.formationsTitre')}</h3>
      <ul data-anime="cascade"><li>${c.t('bureau.crb')}</li><li>${c.t('bureau.ceb')}</li><li>${c.t('bureau.sia')}</li></ul>
    </div>
  </div>
</section>

<section class="b-matieres conteneur" id="matieres">
  <div class="b-matieres-duo">
    ${photo(c, 'buga-comptoir', { classe: 'b-matieres-media', ratio: '4 / 5', sizes: '(max-width: 760px) 60vw, 26vw', attrs: 'data-anime="rideau"' })}
    ${photo(c, 'grok/materiaux', { classe: 'b-matieres-echantillons', ratio: '3 / 2', sizes: '(max-width: 760px) 60vw, 22vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  </div>
  <div>
    <h2 data-anime="lignes">${c.t('bureau.matieresTitre')}</h2>
    <p data-anime>${c.t('bureau.matieresTexte')}</p>
  </div>
</section>

<section class="b-histoire fond-graphite" id="histoire">
  <div class="conteneur b-histoire-grille">
    <div>
      <h2 data-anime="lignes">${c.t('bureau.histoireTitre')}</h2>
      <figure class="demenagement" data-visuel>
        <svg viewBox="0 0 360 200" role="img" aria-label="${c.s('bureau.planAlt')}">
          <defs><pattern id="hachure-dm" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4 H8" class="dm-hachure"/></pattern><clipPath id="clip-dm"><path d="M0 150 C 90 160 200 168 360 156 L 360 200 L 0 200 Z"/></clipPath></defs>
          <rect class="dm-lac" x="0" y="140" width="360" height="60" fill="url(#hachure-dm)" clip-path="url(#clip-dm)"/>
          <path class="dm-rive" d="M0 150 C 90 160 200 168 360 156"/>
          <path class="dm-chemin" d="M96 70 C 120 120 190 126 238 132" />
          <circle class="dm-lieu" cx="96" cy="70" r="6"/><circle class="dm-lieu" cx="238" cy="132" r="6"/>
          <circle class="dm-point" r="9" cx="96" cy="70" data-effet="demenagement"/>
          <text x="96" y="50" text-anchor="middle">${c.t('bureau.rue')}</text>
          <text x="238" y="112" text-anchor="middle">${c.t('bureau.port')}</text>
        </svg>
        <figcaption>${c.t('accueil.appel.schemaLegende')}</figcaption>
      </figure>
    </div>
    <ol class="b-frise" data-anime="cascade">
      ${['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((k) => html`<li><p class="b-date">${c.t(`bureau.${k}.date`)}</p><p>${c.t(`bureau.${k}.texte`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="fin-courte conteneur" id="fin">
  <h2 data-anime="lignes">${c.t('bureau.fin')}</h2>
  <p data-anime>${c.t('bureau.finTexte')}</p>
  <p data-anime>${c.lien('contact', { ancre: 'ecrire', classe: 'bouton', texte: c.t('bureau.finAction') })}</p>
</section>
`;
