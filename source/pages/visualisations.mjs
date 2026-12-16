/* Visualisations : ouverture plein cadre (l'image se calcule par tuiles), pour qui, galerie avec visionneuse
   (chaque image a son lien #image-n), appel court. */
import { html, brut } from '../../outils/gabarit.mjs';
import { photo } from '../gabarits/outils.mjs';

export const page = { cle: 'visualisations', fichier: 'visualisations', imagePartage: 'viz-03-1280.webp' };

const GALERIE = ['viz-01', 'viz-02', 'viz-04', 'viz-05', 'viz-06', 'viz-07', 'viz-08', 'viz-09', 'viz-10', 'viz-11', 'viz-12', 'viz-03'];

export default (c) => html`
<section class="v-ouv" id="debut">
  ${photo(c, 'viz-03', { priorite: true, classe: 'v-ouv-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="visionneuse-tuiles"' })}
  <div class="v-ouv-panneau conteneur">
    <div class="v-ouv-texte">
      <p class="surtitre">${c.t('visualisations.surtitre')}</p>
      <h1 data-anime="lignes">${c.t('visualisations.titre')}</h1>
      <p class="masque-ecran-bas">${c.t('visualisations.texte')}</p>
      <p class="v-actions">${c.lien('contact', { ancre: 'ecrire', params: 'type=visualisation', classe: 'bouton', texte: c.t('visualisations.action'), attrs: 'data-action-principale' })}<span data-info-cle class="v-info">${c.t('visualisations.info')}</span></p>
    </div>
  </div>
</section>

<section class="v-pour conteneur" id="pour-qui">
  <div class="v-pour-tete">
    <h2 data-anime="lignes">${c.t('visualisations.pourTitre')}</h2>
    <p data-anime>${c.t('visualisations.pourTexte')}</p>
  </div>
  <ol class="v-liste" data-anime="cascade">
    ${c.donnees.visualisations.map((v) => html`<li><span class="v-code">${v.code}</span><span class="v-titre">${v.titre}${v.lieu ? html`<span class="v-lieu">, ${v.lieu}</span>` : ''}</span><span class="v-pour-qui">${v.pour}</span></li>`)}
  </ol>
</section>

<section class="v-galerie fond-graphite" id="galerie">
  <div class="conteneur">
    <div class="v-galerie-tete">
      <h2 data-anime="lignes">${c.t('visualisations.galerieTitre')}</h2>
      <p data-anime class="v-aide">${c.t('visualisations.galerieTexte')}</p>
    </div>
    <ul class="v-grille" data-anime="cascade">
      ${GALERIE.map((n, i) => html`<li class="v-item"><a href="#image-${i + 1}" id="image-${i + 1}" class="v-lien" data-visionneuse="${i}" data-sans-transition aria-label="${(c.donnees.images[n] || {}).alt || ''}">${photo(c, n, { classe: 'v-vignette', sizes: '(max-width: 760px) 50vw, 30vw' })}</a></li>`)}
    </ul>
  </div>
  <div class="visionneuse" data-visionneuse-fenetre data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('visualisations.galerieTitre')}" hidden>
    <figure class="visionneuse-cadre" data-vis-cadre><figcaption data-vis-legende></figcaption></figure>
    <button type="button" class="vis-b vis-prec" data-vis="-1" aria-label="${c.s('visualisations.precedente')}">←</button>
    <button type="button" class="vis-b vis-suiv" data-vis="1" aria-label="${c.s('visualisations.suivante')}">→</button>
    <button type="button" class="vis-b vis-fermer" data-vis-fermer aria-label="${c.s('visualisations.fermer')}">×</button>
  </div>
</section>

<section class="fin-courte conteneur" id="fin">
  <h2 data-anime="lignes">${c.t('visualisations.fin')}</h2>
  <p data-anime>${c.t('visualisations.finTexte')}</p>
  <p data-anime>${c.lien('contact', { ancre: 'ecrire', params: 'type=visualisation', classe: 'bouton', texte: c.t('visualisations.finAction') })}</p>
</section>
`;
