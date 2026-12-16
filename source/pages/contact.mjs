/* Contact : ouverture scindée (coordonnées et vitrine du bureau), formulaire simulé en deux temps
   (type de projet prérempli par l'adresse ?type=…), venir au bureau (schéma de la Riviera). */
import { html } from '../../outils/gabarit.mjs';
import { photo } from '../gabarits/outils.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'bureau-vitrine-1280.webp' };

const TYPES = ['Transformation', 'Construction', 'Assainissement', 'Concours', 'Visualisation', 'Autre'];

export default (c) => html`
<section class="c-ouv conteneur" id="debut">
  <div class="c-ouv-texte">
    <p class="surtitre">${c.t('contact.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('contact.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('contact.texte')}</p>
    <p class="c-actions"><a class="bouton" href="#ecrire" data-action-principale>${c.t('contact.formTitre')}</a><span data-info-cle class="c-info">${c.t('contact.info')}</span></p>
    <dl class="c-coord" data-anime="cascade">
      <div><dt>${c.t('contact.telTitre')}</dt><dd>${c.t('commun.alyssa')} · <a href="tel:+41799134336">+41 79 913 43 36</a><br>${c.t('commun.fabian')} · <a href="tel:+41795781845">+41 79 578 18 45</a></dd></div>
      <div><dt>${c.t('contact.emailTitre')}</dt><dd><a href="mailto:info@aw-ar.ch">info@aw-ar.ch</a></dd></div>
    </dl>
  </div>
  ${photo(c, 'bureau-vitrine', { alt: c.s('contact.alt'), priorite: true, classe: 'c-ouv-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-iris-centre data-fx="zoom"' })}
</section>

<section class="c-form fond-carton" id="ecrire">
  <div class="conteneur c-form-grille">
    <div class="c-form-tete">
      <h2 data-anime="lignes">${c.t('contact.formTitre')}</h2>
      <p data-anime>${c.t('contact.formTexte')}</p>
    </div>
    <form data-formulaire class="formulaire c-formulaire" action="#" novalidate>
      <fieldset class="c-types" data-anime="cascade">
        <legend>${c.t('contact.type')}</legend>
        ${TYPES.map((t, i) => html`<label class="c-type"><input type="radio" name="type" value="${t.toLowerCase()}"${i === 0 ? ' checked' : ''}><span>${c.t(`contact.type${t}`)}</span></label>`)}
      </fieldset>
      <div class="c-champs">
        <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-email">${c.t('contact.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="f-commune">${c.t('contact.commune')}</label><input id="f-commune" name="commune" autocomplete="address-level2"></div>
        <div class="champ champ--large"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      </div>
      <p class="mention-donnees">${c.tb('contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="c-venir conteneur" id="venir">
  <div>
    <h2 data-anime="lignes">${c.t('contact.schemaTitre')}</h2>
    <p data-anime>${c.t('contact.schemaTexte')}</p>
    <p data-anime class="c-ide">Antonuccio Wieland Architectes EPFL SIA Sàrl · ${c.t('commun.ide')}</p>
  </div>
  <figure class="riviera riviera--contact" data-visuel>
    <svg viewBox="0 0 400 240" data-fx="trace" role="img" aria-label="${c.s('accueil.appel.schema')}">
      <defs><pattern id="hachure-lac-c" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4 H8" class="riviera-hachure"/></pattern><clipPath id="clip-lac-c"><path d="M0 118 C 70 124 120 130 160 136 C 210 144 250 152 285 168 C 315 182 345 204 372 240 L 0 240 Z"/></clipPath></defs>
        <rect class="riviera-lac" x="0" y="100" width="400" height="140" fill="url(#hachure-lac-c)" clip-path="url(#clip-lac-c)"/>
      <path class="riviera-rive" data-fx-trait d="M0 118 C 70 124 120 130 160 136 C 210 144 250 152 285 168 C 315 182 345 204 372 240"/>
      <text class="riviera-lac-nom" x="96" y="196">Léman</text>
      <circle class="riviera-bureau" cx="130" cy="124" r="7"/>
      <g class="riviera-noms">
        <text x="36" y="96" text-anchor="middle">Lausanne</text>
        <text x="130" y="106" text-anchor="middle" class="riviera-vevey">Vevey</text>
        <text x="245" y="128" text-anchor="middle">Montreux</text>
      </g>
    </svg>
    <figcaption>${c.t('accueil.appel.schemaLegende')}</figcaption>
  </figure>
</section>
`;
