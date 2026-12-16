/* Page 404 : une maquette d'étude dont il manque une pièce. */
import { html } from '../../outils/gabarit.mjs';
import { photo } from '../gabarits/outils.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable conteneur" id="debut">
  <div class="introuvable-texte">
    <p class="surtitre">404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}${c.lien('projets', { classe: 'lien-fleche', texte: c.t('introuvable.projets') })}</p>
  </div>
  ${photo(c, 'maquette-reelle', { priorite: true, classe: 'introuvable-media', ratio: '4 / 3', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-iris-centre data-fx="parallaxe"' })}
</section>
`;
