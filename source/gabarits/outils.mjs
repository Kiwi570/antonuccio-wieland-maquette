/* Outils communs aux pages du projet : photo du plan des images, disposition de la table des projets. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Photo tirée de donnees/images.json (alt et cadrage choisis au plan des images). */
export function photo(c, nom, o = {}) {
  const i = (c.donnees.images || {})[nom] || {};
  return c.media({ nom, alt: o.alt ?? i.alt ?? '', cadrage: o.cadrage || i.cadrage || '50% 50%', cadrageMobile: o.cadrageMobile || i.mobile?.cadrage, sizes: o.sizes || '100vw', priorite: o.priorite, classe: o.classe || '', ratio: o.ratio, legende: o.legende, attrs: o.attrs || '' });
}

/* Nombres à la suisse romande : 6 754, 24 721 (espace fine insécable). */
export const nombre = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const unDecimal = (n) => (Math.round(n * 10) / 10).toString().replace('.', ',');

/* Table des projets : chaque projet est un cube dont la base a pour aire sa surface de plancher (m²).
   Rangées dans l'ordre chronologique, largeur de rangée 290 m, 16 m entre les volumes. */
export function dispositionTable(projets) {
  const L = 290, G = 16;
  const tries = [...projets].sort((a, b) => a.annee - b.annee || a.code.localeCompare(b.code));
  const rangees = []; let r = { items: [], l: 0, p: 0 };
  for (const p of tries) {
    const s = Math.sqrt(p.sp);
    if (r.items.length && r.l + G + s > L) { rangees.push(r); r = { items: [], l: 0, p: 0 }; }
    r.l += (r.items.length ? G : 0) + s; r.p = Math.max(r.p, s); r.items.push({ ...p, s });
  }
  rangees.push(r);
  const M = 22; // marge du plateau
  let z = M; const volumes = [];
  for (const rg of rangees) {
    let x = M + (L - rg.l) / 2;
    for (const it of rg.items) { volumes.push({ ...it, x, z: z + (rg.p - it.s) / 2 }); x += it.s + G; }
    z += rg.p + G;
  }
  return { volumes, largeur: L + 2 * M, profondeur: z - G + M };
}

/* Photos de chaque projet (vraies photos et images de concours du client) ; sans photo, une axonométrie de son volume. */
export const PHOTOS = {
  tope: ['tope-tour', 'tope-facade', 'tope-axo'], wepe: ['wepe-foret', 'wepe-hiver'], buga: ['buga-epicerie', 'buga-comptoir', 'buga-salle'],
  babl: ['babl-rendu', 'babl-terrain'], coli: ['coli-rendu'], sasi: ['sasi-rendu'], ajne: ['ajne-rendu'], ver: ['ver-villa'],
  utt: ['utt-tour'], fast: ['fast-chambre', 'fast-axo'], bepu: ['bepu-sejour'], labe: ['labe-maison', 'labe-grenier'],
};
/* Adresse d'une variante d'image d'au moins « min » pixels de large (la plus petite qui suffit). */
export function variante(c, nom, min = 480) {
  const i = (c.donnees.images || {})[nom]; if (!i) return null;
  const ws = [...(i.largeurs || [])].sort((a, b) => a - b);
  const w = ws.find((x) => x >= min) || ws[ws.length - 1];
  return w ? { src: `/assets/images/${nom}-${w}.webp`, alt: i.alt || '', cadrage: i.cadrage || '50% 50%' } : null;
}
