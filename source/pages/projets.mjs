/* Projets : ouverture « numéro en très grand », index filtrable (fiche de chaque projet par son lien #p-…),
   total des surfaces de la sélection, dessins du bureau, appel court. */
import { html, brut } from '../../outils/gabarit.mjs';
import { photo, nombre, unDecimal, PHOTOS, variante } from '../gabarits/outils.mjs';

export const page = { cle: 'projets', fichier: 'projets', imagePartage: 'tope-paysage-1280.webp' };



/* Axonométrie du volume du projet, à côté de celui du plus grand projet (caserne de Marly, 7 845 m²) en pointillé :
   même échelle, arête proportionnelle à la racine de la surface. */
const REF = 7845;
function cube(p) {
  const k = 0.75, base = 140;
  const boite = (cx, a) => {
    const dx = a * 0.866, dy = a * 0.5;
    const P = (l) => l.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    return { haut: P([[cx, base - a - dy * 2], [cx + dx, base - a - dy], [cx, base - a], [cx - dx, base - a - dy]]),
      gauche: P([[cx - dx, base - a - dy], [cx, base - a], [cx, base], [cx - dx, base - dy]]),
      droite: P([[cx, base - a], [cx + dx, base - a - dy], [cx + dx, base - dy], [cx, base]]) };
  };
  const ref = p.sp < REF ? boite(122, Math.sqrt(REF) * k) : null;
  const moi = boite(ref ? 48 : 100, Math.max(5, Math.sqrt(p.sp) * k));
  return html`<svg class="fiche-cube" viewBox="0 0 200 150" aria-hidden="true">${ref ? html`<g class="c-ref"><polygon points="${ref.haut}"/><polygon points="${ref.gauche}"/><polygon points="${ref.droite}"/></g>` : ''}<g class="c-moi"><polygon class="c-h" points="${moi.haut}"/><polygon class="c-g" points="${moi.gauche}"/><polygon class="c-d" points="${moi.droite}"/></g><path d="M6 ${base + 4} H194" class="c-sol"/></svg>`;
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
    <div class="p-tri" role="group" aria-label="${c.s('projets.trier')}">
      <button type="button" class="filtre" data-tri="annee" aria-pressed="true">${c.t('projets.recents')}</button>
      <button type="button" class="filtre" data-tri="sp" aria-pressed="false">${c.t('projets.grands')}</button>
    </div>
    <p class="p-total" data-effet="surface-cumulee" style="--part:1"><span class="p-total-n" data-total>${nombre(total)}</span> <span>${c.t('projets.total')}</span><span class="p-total-barre" aria-hidden="true"><span></span></span></p>
  </div>
  <p class="p-entete-liste" aria-hidden="true"><span>${c.t('projets.colCode')}</span><span>${c.t('projets.colProjet')}</span><span>${c.t('projets.colCommune')}</span><span>${c.t('projets.colAnnees')}</span><span>${c.t('projets.colSurface')}</span></p>
  <div class="p-liste">
    <div class="p-apercu" data-apercu-fenetre aria-hidden="true" data-audit-ignorer hidden></div>
    ${projets.map((p) => {
      const ph = PHOTOS[p.id] || [];
      const ap = ph.length ? variante(c, ph[0], 480) : null;
      return html`<details class="p-fiche" id="p-${p.id}" data-type="${p.type}" data-statut="${p.statut}" data-sp="${p.sp}" data-annee="${p.annee}" data-ordre="${p.code}"${ap ? brut(` data-apercu="${ap.src}"`) : ''}>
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
          ${ph.length ? ph.slice(0, 3).map((n, i) => photo(c, n, { classe: `p-photo p-photo--${i}`, sizes: i ? '(max-width: 760px) 50vw, 18vw' : '(max-width: 760px) 100vw, 36vw' })) : html`<figure class="p-cube" data-visuel>${cube(p)}<figcaption>${c.s('projets.plan', { sp: nombre(p.sp) })} · ${c.s('projets.cote', { cote: unDecimal(Math.sqrt(p.sp)) })}${p.sp < 7845 ? ' · ' + c.s('projets.reference') : ''}</figcaption></figure>`}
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
