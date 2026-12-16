/* Accueil : la table des vingt projets (moment, dans l'ouverture), trois réalisations, le métier, les concours,
   les visualisations, les chantiers en cours, les associés, l'appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { photo, nombre, unDecimal, dispositionTable, PHOTOS, variante } from '../gabarits/outils.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'buga-facade-1280.webp' };

/* Jours de chantier à la date de génération ; le navigateur les recalcule à la date du jour (heure de Vevey). */
const joursDepuis = (iso) => Math.max(0, Math.floor((Date.now() - Date.parse(iso + 'T00:00:00+01:00')) / 864e5));

function fiche(c, p) {
  const sp = `${nombre(p.sp)} m²`;
  const v = PHOTOS[p.id] ? variante(c, PHOTOS[p.id][0], 320) : null;
  return html`<div class="fiche" data-fiche aria-live="polite">
    <figure class="fiche-photo" data-f="photoBloc"${v ? '' : brut(' hidden')}>${v ? html`<img data-f="photo" src="${v.src}" alt="${v.alt}" width="320" height="240" style="object-position:${v.cadrage}" loading="lazy" decoding="async">` : ''}</figure>
    <p class="fiche-code"><span data-f="code">${p.code}</span><span class="fiche-prix" data-f="prix"${p.prix ? '' : brut(' hidden')}>${p.prix || ''}</span></p>
    <p class="fiche-titre" data-f="titre">${p.titre}</p>
    <p class="fiche-lieu" data-f="lieu">${p.commune} · ${p.annees}</p>
    <dl class="fiche-donnees">
      <div><dt>${c.t('accueil.table.sp')}</dt><dd data-f="sp">${sp}</dd></div>
      <div data-f="vbBloc"${p.vb ? '' : brut(' hidden')}><dt>${c.t('accueil.table.vb')}</dt><dd data-f="vb">${p.vb ? `${nombre(p.vb)} m³` : ''}</dd></div>
      <div class="fiche-mo"><dt>${c.t('accueil.table.mo')}</dt><dd data-f="mo">${p.mo}</dd></div>
    </dl>
    <p class="fiche-base" data-f="base">${c.s('accueil.table.base', { sp: nombre(p.sp), cote: unDecimal(Math.sqrt(p.sp)) })}</p>
    <a class="fiche-lien" data-f="lien" href="${c.url('projets', `p-${p.id}`)}" data-libelle="${c.libelle('projets')}">${c.t('commun.voirProjet')}</a>
  </div>`;
}

function table(c) {
  const projets = c.donnees.projets;
  const { volumes, largeur, profondeur } = dispositionTable(projets);
  const babl = projets.find((p) => p.id === 'babl');
  const donneesJson = JSON.stringify(projets.map((p) => ({ ...p, photo: PHOTOS[p.id] ? variante(c, PHOTOS[p.id][0], 320) : null, base: c.s('accueil.table.base', { sp: nombre(p.sp), cote: unDecimal(Math.sqrt(p.sp)) }), lien: c.url('projets', `p-${p.id}`), sp: `${nombre(p.sp)} m²`, vb: p.vb ? `${nombre(p.vb)} m³` : '' }))).replace(/</g, '\\u003c');
  return html`<section class="ecran table-section" id="debut" data-moment>
  <div class="table-texte">
    <p class="surtitre">${c.t('accueil.table.surtitre')}</p>
    <h1 class="table-titre" data-anime="gsap"><span class="tl"><span class="tl-in">${c.t('accueil.table.titre1')}</span></span> <span class="tl"><span class="tl-in">${c.t('accueil.table.titre2')}</span></span></h1>
    <p class="table-intro masque-ecran-bas">${c.t('accueil.table.texte')}</p>
    <p class="table-actions">${c.lien('contact', { ancre: 'ecrire', classe: 'bouton', texte: c.t('accueil.table.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="table-info" data-info-cle><span class="pastille-prix">1er</span>${c.t('accueil.table.info')}</span></p>
    ${fiche(c, babl)}
  </div>
  <div class="table-cadre" role="group" aria-label="${c.s('accueil.table.region')}">
    <div class="table-scene" data-table data-iris-centre data-visuel data-effet="table-de-maquettes">
      <div class="table" aria-hidden="true" data-audit-ignorer style="--tw:${largeur.toFixed(1)};--td:${profondeur.toFixed(1)}">
        <div class="plateau" aria-hidden="true" data-audit-ignorer>
          <span class="plateau-echelle"><span class="plateau-barre"></span>${c.t('accueil.table.echelle')}</span>
          <span class="plateau-nord">${c.t('accueil.table.nord')}</span>
        </div>
        ${volumes.map((v, i) => html`<span class="vol vol--${v.type}${v.statut === 'en-cours' ? ' vol--en-cours' : ''}${v.id === 'babl' ? ' est-choisi' : ''}" data-vol="${v.id}" data-type="${v.type}" data-statut="${v.statut}" style="--x:${v.x.toFixed(1)};--z:${v.z.toFixed(1)};--s:${v.s.toFixed(2)};--i:${i}"><span class="ombre"></span><span class="cube"><span class="f f-n"></span><span class="f f-s"></span><span class="f f-e"></span><span class="f f-o"></span><span class="f f-d">${v.s >= 45 ? html`<span class="vol-code">${v.code.slice(0, 3)}</span>` : ''}</span></span></span>`)}
      </div>
    </div>
    <div class="table-outils">
      <div class="filtres" role="group" aria-label="${c.s('accueil.table.filtres')}">
        <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('accueil.table.tous')} <span>20</span></button>
        <button type="button" class="filtre" data-filtre="realisation" aria-pressed="false"><i class="leg leg--r" aria-hidden="true"></i>${c.t('accueil.table.realisations')} <span>13</span></button>
        <button type="button" class="filtre" data-filtre="concours" aria-pressed="false"><i class="leg leg--c" aria-hidden="true"></i>${c.t('accueil.table.concours')} <span>7</span></button>
        <button type="button" class="filtre" data-filtre="en-cours" aria-pressed="false"><i class="leg leg--e" aria-hidden="true"></i>${c.t('accueil.table.encours')} <span>2</span></button>
      </div>
      <div class="tourner">
        <button type="button" class="tourner-b tourner-b--texte" data-choix="-1" aria-label="${c.s('accueil.table.precedent')}">‹</button>
        <button type="button" class="tourner-b" data-tourner="-1" aria-label="${c.s('accueil.table.gauche')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7H4V3M4.6 7A8 8 0 1 1 4 12"/></svg></button>
        <button type="button" class="tourner-b" data-tourner="1" aria-label="${c.s('accueil.table.droite')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 7h4V3M19.4 7A8 8 0 1 0 20 12"/></svg></button>
        <button type="button" class="tourner-b tourner-b--texte" data-choix="1" aria-label="${c.s('accueil.table.suivant')}">›</button>
      </div>
    </div>
    <p class="table-legende"><span class="glisser">${c.t('accueil.table.glisser')}</span> · ${c.t('accueil.table.legende')}</p>
    <div class="table-etiquette" data-etiquette aria-hidden="true" data-audit-ignorer hidden><span data-e="code"></span><span data-e="titre"></span><span data-e="sp"></span></div>
  </div>
  <script type="application/json" id="projets-json">${brut(donneesJson)}</script>
</section>`;
}

const cote = (txt) => html`<span class="cote" data-effet="cote" aria-hidden="true"><span class="cote-trait"></span><span class="cote-txt">${txt}</span></span>`;

export default (c) => html`
${table(c)}

<section class="realisations" id="realisations">
  <div class="conteneur entete-section">
    <h2 data-anime="lignes">${c.t('accueil.realisations.titre')}</h2>
    <p data-anime>${c.t('accueil.realisations.texte')}</p>
  </div>
  <article class="real real--grand conteneur">
    ${photo(c, 'tope-paysage', { classe: 'real-media', sizes: '(max-width: 760px) 100vw, 1240px', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    ${cote(c.s('accueil.realisations.tope.cote'))}
    <div class="real-texte">
      <p class="real-lieu">${c.t('accueil.realisations.tope.lieu')}</p>
      <h3>${c.t('accueil.realisations.tope.titre')}</h3>
      <p>${c.t('accueil.realisations.tope.texte')}</p>
      ${c.lien('projets', { ancre: 'p-tope', classe: 'lien-fleche', texte: c.t('commun.voirProjet') })}
    </div>
  </article>
  <div class="real-duo conteneur">
    <article class="real">
      ${photo(c, 'wepe-foret', { classe: 'real-media', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
      ${cote(c.s('accueil.realisations.wepe.cote'))}
      <div class="real-texte">
        <p class="real-lieu">${c.t('accueil.realisations.wepe.lieu')}</p>
        <h3>${c.t('accueil.realisations.wepe.titre')}</h3>
        <p>${c.t('accueil.realisations.wepe.texte')}</p>
        ${c.lien('projets', { ancre: 'p-wepe', classe: 'lien-fleche', texte: c.t('commun.voirProjet') })}
      </div>
    </article>
    <article class="real real--decale">
      ${photo(c, 'buga-facade', { classe: 'real-media', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
      ${cote(c.s('accueil.realisations.buga.cote'))}
      <div class="real-texte">
        <p class="real-lieu">${c.t('accueil.realisations.buga.lieu')}</p>
        <h3>${c.t('accueil.realisations.buga.titre')}</h3>
        <p>${c.t('accueil.realisations.buga.texte')}</p>
        ${c.lien('projets', { ancre: 'p-buga', classe: 'lien-fleche', texte: c.t('commun.voirProjet') })}
      </div>
    </article>
  </div>
</section>

<section class="metier fond-carton" id="metier">
  <div class="conteneur metier-grille">
    <div class="metier-tete">
      <h2 data-anime="lignes">${c.t('accueil.metier.titre')}</h2>
      <p data-anime>${c.t('accueil.metier.texte')}</p>
    </div>
    <ul class="metier-liste" data-anime="cascade">
      <li><svg class="metier-dessin" viewBox="0 0 120 80" data-fx="trace" aria-hidden="true"><path d="M10 70 L30 18 L104 26 L96 72 Z" stroke-dasharray="4 4"/><path d="M42 56 L44 36 L74 38 L72 58 Z"/><path d="M44 36 L54 28 L84 30 L74 38 M74 58 L84 50 L84 30"/></svg><h3>${c.t('accueil.metier.faisabilite.titre')}</h3><p>${c.t('accueil.metier.faisabilite.texte')}</p></li>
      <li><svg class="metier-dessin" viewBox="0 0 120 80" data-fx="trace" aria-hidden="true"><path d="M12 12 H108 V68 H12 Z"/><path d="M12 40 H54 M66 40 H108 M60 12 V30 M60 50 V68"/><path d="M54 40 A12 12 0 0 1 66 28"/></svg><h3>${c.t('accueil.metier.projet.titre')}</h3><p>${c.t('accueil.metier.projet.texte')}</p></li>
      <li><svg class="metier-dessin" viewBox="0 0 120 80" data-fx="trace" aria-hidden="true"><path d="M4 70 H116"/><path d="M24 70 V30 L60 8 L96 30 V70"/><path d="M24 50 H96 M24 30 H96"/><path d="M40 70 V58 H54 V70"/></svg><h3>${c.t('accueil.metier.chantier.titre')}</h3><p>${c.t('accueil.metier.chantier.texte')}</p></li>
      <li><svg class="metier-dessin" viewBox="0 0 120 80" data-fx="trace" aria-hidden="true"><path d="M60 30 L10 6 M60 30 L110 6 M60 30 L10 76 M60 30 L110 76"/><path d="M30 16 V64 M90 16 V64 M44 23 V50 M76 23 V50"/></svg><h3>${c.t('accueil.metier.images.titre')}</h3><p>${c.t('accueil.metier.images.texte')}</p></li>
    </ul>
    <p class="metier-formations" data-anime>${c.t('accueil.metier.formations')}</p>
  </div>
</section>

<section class="concours fond-graphite" id="concours">
  <div class="conteneur concours-grille">
    <div class="concours-tete">
      <h2 data-anime="lignes">${c.t('accueil.concours.titre')}</h2>
      <p data-anime>${c.t('accueil.concours.texte')}</p>
    </div>
    <ol class="rangs">
      ${['r1', 'r3', 'r2'].map((r) => html`<li class="rang">
        <p class="rang-num"><span class="rang-chiffre" data-effet="rangs">${c.t(`accueil.concours.${r}.rang`)}</span><span class="rang-suffixe">${c.t(`accueil.concours.${r}.suffixe`)}</span></p>
        <div><h3>${c.t(`accueil.concours.${r}.titre`)}</h3><p>${c.t(`accueil.concours.${r}.texte`)}</p><p class="rang-date">${c.t(`accueil.concours.${r}.date`)}</p></div>
      </li>`)}
    </ol>
    ${photo(c, 'babl-rendu', { classe: 'concours-media', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="images-section" id="images">
  <div class="conteneur images-tete">
    <h2 data-anime="lignes">${c.t('accueil.images.titre')}</h2>
    <div><p data-anime>${c.t('accueil.images.texte')}</p>
    <p data-anime>${c.lien('visualisations', { classe: 'lien-fleche', texte: c.t('accueil.images.lien') })}</p></div>
  </div>
  <div class="images-rangee" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.images.region')}">
    <div class="images-piste" data-effet="rangee-images">
      ${photo(c, 'viz-01', { classe: 'images-carte images-carte--rendu', ratio: '1 / 1', sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-effet="rendu-tuiles"' })}
      ${['viz-04', 'viz-06', 'viz-12', 'viz-03', 'viz-09'].map((n) => photo(c, n, { classe: 'images-carte', ratio: n === 'viz-12' ? '1 / 1' : '4 / 3', sizes: '(max-width: 760px) 70vw, 30vw' }))}
    </div>
  </div>
</section>

<section class="chantiers conteneur" id="chantiers">
  <div class="chantiers-tete">
    <h2 data-anime="lignes">${c.t('accueil.chantiers.titre')}</h2>
    ${photo(c, 'tope-chantier', { classe: 'chantiers-media', ratio: '3 / 2', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
  </div>
  <div class="chantiers-liste">
    ${['grim', 'reso'].map((k) => html`<article class="chantier" data-debut="${c.s(`accueil.chantiers.${k}.debut`)}" data-effet="jours-de-chantier">
      <p class="chantier-jours"><span class="chantier-n" data-jours>${joursDepuis(c.s(`accueil.chantiers.${k}.debut`))}</span><span class="chantier-u">${c.t('accueil.chantiers.jours')}</span></p>
      <div class="chantier-barre" aria-hidden="true"><span></span></div>
      <p class="chantier-code">${c.t(`accueil.chantiers.${k}.code`)} · ${c.t(`accueil.chantiers.${k}.lieu`)}</p>
      <h3>${c.t(`accueil.chantiers.${k}.titre`)}</h3>
      <p class="chantier-date">${c.t(`accueil.chantiers.${k}.dateTexte`)}</p>
    </article>`)}
    <div class="livres" data-anime>
      <p class="livres-titre">${c.t('accueil.chantiers.livres')}</p>
      <ul><li>${c.t('accueil.chantiers.l1')}</li><li>${c.t('accueil.chantiers.l2')}</li><li>${c.t('accueil.chantiers.l3')}</li></ul>
    </div>
  </div>
</section>

<section class="associes fond-carton" id="associes">
  <div class="conteneur associes-grille">
    ${photo(c, 'associes-duo', { classe: 'associes-media', ratio: '3 / 2', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-anime="rideau"' })}
    <div class="associes-texte">
      <h2 data-anime="lignes">${c.t('accueil.associes.titre')}</h2>
      <p class="noms"><span class="nom-a" data-effet="point-median">Alyssa Antonuccio</span><span class="point" aria-hidden="true"></span><span class="nom-f">Fabian Wieland</span></p>
      <div class="associes-duo" data-anime="cascade">
        <p><strong>${c.t('commun.alyssa')}</strong> ${c.t('accueil.associes.alyssa')}</p>
        <p><strong>${c.t('commun.fabian')}</strong> ${c.t('accueil.associes.fabian')}</p>
      </div>
      <p data-anime>${c.t('accueil.associes.equipe')}</p>
      <p data-anime>${c.lien('bureau', { classe: 'lien-fleche', texte: c.t('accueil.associes.lien') })}</p>
    </div>
  </div>
</section>

<section class="appel fond-orange" id="appel">
  <div class="conteneur appel-grille">
    <div>
      <h2 data-anime>${c.t('accueil.appel.titre')}</h2>
      <p data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="appel-actions" data-anime>${c.lien('contact', { ancre: 'ecrire', classe: 'bouton bouton--sombre', texte: c.t('accueil.appel.action') })}<a class="appel-tel" href="tel:+41799134336">A. Antonuccio · +41 79 913 43 36</a><a class="appel-tel" href="tel:+41795781845">F. Wieland · +41 79 578 18 45</a></p>
    </div>
    <figure class="riviera" data-visuel>
      <svg viewBox="0 0 400 240" data-fx="trace" role="img" aria-label="${c.s('accueil.appel.schema')}">
        <defs><pattern id="hachure-lac" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4 H8" class="riviera-hachure"/></pattern><clipPath id="clip-lac"><path d="M0 118 C 70 124 120 130 160 136 C 210 144 250 152 285 168 C 315 182 345 204 372 240 L 0 240 Z"/></clipPath></defs>
        <rect class="riviera-lac" x="0" y="100" width="400" height="140" fill="url(#hachure-lac)" clip-path="url(#clip-lac)"/>
        <path class="riviera-rive" data-fx-trait d="M0 118 C 70 124 120 130 160 136 C 210 144 250 152 285 168 C 315 182 345 204 372 240"/>
        <text class="riviera-lac-nom" x="96" y="196">Léman</text>
        <g class="riviera-onde"><circle cx="130" cy="124" r="10"/><circle cx="130" cy="124" r="10"/></g>
        <g class="riviera-points"><circle cx="36" cy="110" r="4"/><circle cx="178" cy="94" r="4"/><circle cx="215" cy="137" r="4"/><circle cx="245" cy="143" r="4"/><circle cx="258" cy="110" r="4"/><circle cx="280" cy="156" r="4"/><circle cx="322" cy="181" r="4"/></g>
        <circle class="riviera-bureau" cx="130" cy="124" r="7"/>
        <g class="riviera-noms">
          <text x="36" y="96" text-anchor="middle">Pully</text>
          <text x="130" y="106" text-anchor="middle" class="riviera-vevey">Vevey</text>
          <text x="186" y="76" text-anchor="middle">Blonay</text>
          <text x="245" y="128" text-anchor="middle">Montreux</text>
          <text x="330" y="166" text-anchor="middle">Villeneuve</text>
        </g>
      </svg>
      <figcaption>${c.t('accueil.appel.schemaLegende')}</figcaption>
    </figure>
  </div>
</section>
`;
