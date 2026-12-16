/* Projets : ouverture « numéro en très grand », index filtrable (fiche de chaque projet par son lien #p-…),
   total des surfaces de la sélection, dessins du bureau, appel court. */
import { html, brut } from '../../outils/gabarit.mjs';
import { photo, nombre, unDecimal } from '../gabarits/outils.mjs';

export const page = { cle: 'projets', fichier: 'projets', imagePartage: 'tope-paysage-1280.webp' };

/* Photos par projet (vraies photos et images de concours du client) ; sans photo, l'axonométrie de son volume. */
const PHOTOS = {
  tope: ['tope-tour', 'tope-facade', 'tope-axo'], wepe: ['wepe-foret', 'wepe-hiver'], buga: ['buga-epicerie', 'buga-comptoir', 'buga-salle'],
  babl: ['babl-rendu', 'babl-terrain'], coli: ['coli-rendu'], sasi: ['sasi-rendu'], ajne: ['ajne-rendu'], ver: ['ver-villa'],
  utt: ['utt-tour'], fast: ['fast-chambre', 'fast-axo'], bepu: ['bepu-sejour'], labe: ['labe-maison', 'labe-grenier'],
};

/* Petit cube en axonométrie, arête proportionnelle à la racine de la surface (même échelle pour tous). */
function cube(p) {
  const a = Math.max(10, Math.sqrt(p.sp) * 1.15), cx = 70, base = 104;
  const dx = a * 0.866, dy = a * 0.5;
  const pts = (l) => l.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const haut = [[cx, base - a - dy * 2], [cx + dx, base - a - dy], [cx, base - a], [cx - dx, base - a - dy]];
  const gauche = [[cx - dx, base - a - dy], [cx, base - a], [cx, base], [cx - dx, base - dy]];
  const droite = [[cx, base - a], [cx + dx, base - a - dy], [cx + dx, base - dy], [cx, base]];
  return html`<svg class="fiche-cube" viewBox="0 0 140 112" aria-hidden="true" data-fx="trace"><polygon class="c-h" points="${pts(haut)}"/><polygon class="c-g" points="${pts(gauche)}"/><polygon class="c-d" points="${pts(droite)}"/><path d="M8 ${base + 4} H132" class="c-sol"/></svg>`;
}

export default (c) => {
  const projets = [...c.donnees.projets].sort((a, b) => b.annee - a.annee || b.code.localeCompare(a.code));
  const total = projets.reduce((s, p) => s + p.sp, 0);
  return html`
<section class="p-ouv" id="debut">
  <div class="conteneur p-ouv-grille">
    <p class="p-vingt" data-iris-centre aria-hidden="true"><span data-effet="vingt" class="p-vingt-n">20</span></p>
    <div class="p-ouv-texte">
      <p class="surtitre">${c.t('projets.surtitre')}</p>
      <h1 data-anime="lignes">${c.t('projets.titre')}</h1>
      <p class="masque-ecran-bas">${c.t('projets.texte')}</p>
      <p class="p-ouv-actions">${c.lien('contact', { ancre: 'ecrire', classe: 'bouton', texte: c.t('projets.action'), attrs: 'data-action-principale' })}<span data-info-cle class="p-info">${c.t('projets.info')}</span></p>
    </div>
  </div>
  <div class="p-bande" data-galerie aria-hidden="true">
    <div class="p-bande-piste" data-effet="bande-photos">
      ${['tope-paysage', 'buga-epicerie', 'wepe-volume', 'fast-chambre', 'labe-maison', 'babl-rendu', 'utt-tour', 'buga-comptoir'].map((n) => photo(c, n, { classe: 'p-bande-carte', sizes: '(max-width: 760px) 50vw, 22vw', alt: '' }))}
    </div>
  </div>
</section>

<section class="p-index conteneur" id="index">
  <div class="p-outils" data-anime>
    <div class="filtres" role="group" aria-label="${c.s('projets.filtres')}">
      <button type="button" class="filtre" data-pf="tous" aria-pressed="true">${c.t('accueil.table.tous')} <span>20</span></button>
      <button type="button" class="filtre" data-pf="realisation" aria-pressed="false">${c.t('accueil.table.realisations')} <span>13</span></button>
      <button type="button" class="filtre" data-pf="concours" aria-pressed="false">${c.t('accueil.table.concours')} <span>7</span></button>
      <button type="button" class="filtre" data-pf="en-cours" aria-pressed="false">${c.t('accueil.table.encours')} <span>2</span></button>
    </div>
    <p class="p-total" data-effet="surface-cumulee" style="--part:1"><span class="p-total-n" data-total>${nombre(total)}</span> <span>${c.t('projets.total')}</span><span class="p-total-barre" aria-hidden="true"><span></span></span></p>
  </div>
  <p class="p-entete-liste" aria-hidden="true"><span>${c.t('projets.colCode')}</span><span>${c.t('projets.colProjet')}</span><span>${c.t('projets.colCommune')}</span><span>${c.t('projets.colAnnees')}</span><span>${c.t('projets.colSurface')}</span></p>
  <div class="p-liste">
    ${projets.map((p) => {
      const ph = PHOTOS[p.id] || [];
      return html`<details class="p-fiche" id="p-${p.id}" data-type="${p.type}" data-statut="${p.statut}" data-sp="${p.sp}">
      <summary class="p-ligne">
        <span class="p-code">${p.code}</span>
        <span class="p-titre">${p.titre}${p.prix ? html` <em class="p-prix">${p.prix}</em>` : ''}${p.statut === 'en-cours' ? html` <em class="p-encours">${c.t('accueil.table.statutEnCours')}</em>` : ''}</span>
        <span class="p-commune">${p.commune}</span>
        <span class="p-annees">${p.annees}</span>
        <span class="p-sp">${nombre(p.sp)}&nbsp;m²</span>
        <span class="p-plus" aria-hidden="true"></span>
      </summary>
      <div class="p-corps">
        <div class="p-corps-texte">
          <p>${p.texte}</p>
          <dl class="p-donnees">
            <div><dt>${c.t('accueil.table.mo')}</dt><dd>${p.mo}</dd></div>
            <div><dt>${p.spLibelle || 'SP'}</dt><dd>${p.spEnviron ? c.s('projets.environ') + ' ' : ''}${nombre(p.sp)}&nbsp;m²</dd></div>
            ${p.vb ? html`<div><dt>VB</dt><dd>${nombre(p.vb)}&nbsp;m³</dd></div>` : ''}
            <div><dt>${c.t('projets.statut')}</dt><dd>${p.statut === 'en-cours' ? c.s('accueil.table.statutEnCours') : c.s('accueil.table.statutTermine')}</dd></div>
          </dl>
        </div>
        <div class="p-corps-media${ph.length ? '' : ' p-corps-media--cube'}">
          ${ph.length ? ph.slice(0, 3).map((n, i) => photo(c, n, { classe: `p-photo p-photo--${i}`, sizes: i ? '(max-width: 760px) 50vw, 18vw' : '(max-width: 760px) 100vw, 36vw' })) : html`<figure class="p-cube" data-visuel>${cube(p)}<figcaption>${c.s('projets.plan', { sp: nombre(p.sp) })} · ${c.s('projets.cote', { cote: unDecimal(Math.sqrt(p.sp)) })}</figcaption></figure>`}
        </div>
      </div>
    </details>`; })}
  </div>
</section>

<section class="p-dessins fond-carton" id="dessins">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('projets.dessinsTitre')}</h2>
    <p class="p-dessins-texte" data-anime>${c.t('projets.dessinsTexte')}</p>
    <div class="p-dessins-grille" data-anime="cascade">
      ${['dessin-situation', 'dessin-coupe', 'dessin-facade', 'dessin-plan'].map((n) => photo(c, n, { classe: 'p-dessin', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 45vw' }))}
    </div>
  </div>
</section>

<section class="fin-courte conteneur" id="fin">
  <h2 data-anime="lignes">${c.t('projets.fin')}</h2>
  <p data-anime>${c.t('projets.finTexte')}</p>
  <p data-anime>${c.lien('contact', { ancre: 'ecrire', classe: 'bouton', texte: c.t('projets.finAction') })}</p>
</section>
`;
};
