/* Effets propres à Antonuccio Wieland Architectes. Le socle gère l'ouverture, le voile, l'en-tête, les apparitions
   et la bibliothèque d'effets (lignes, cascade, rideau, parallaxe, zoom, trace) posés par attributs dans les pages.
   Ici : la table de maquettes (moment de l'accueil), l'intro, et les petites animations marquées data-effet. */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- La table de maquettes ---------- */
const table = { angle: -26, vitesse: 0, demo: true, el: null, scene: null, t0: 0 };

/* Transformation écrite directement sur la table (une variable héritée ferait recalculer chacune des 120 faces). */
function poserAngle(a) { table.angle = a; if (table.el) table.el.style.transform = `rotateX(54deg) rotateZ(${a.toFixed(2)}deg)`; }

function initTable() {
  const scene = $('[data-table]');
  if (!scene) return;
  table.scene = scene; table.el = $('.table', scene);
  let donnees = [];
  try { donnees = JSON.parse($('#projets-json')?.textContent || '[]'); } catch {}
  const parId = Object.fromEntries(donnees.map((p) => [p.id, p]));
  const fiche = $('[data-fiche]');

  /* Démonstration : la table oscille doucement tant que le visiteur ne l'a pas touchée ; ensuite, seule l'inertie compte. */
  boucle(scene, (dt, t) => {
    if (table.demo) {
      if (!table.t0) table.t0 = t;
      poserAngle(-26 + Math.sin((t - table.t0) * 0.45) * 14);
    } else if (Math.abs(table.vitesse) > 0.01) {
      poserAngle(table.angle + table.vitesse * dt);
      table.vitesse *= Math.pow(0.04, dt);
    }
  }, { lourde: true });
  const arreterDemo = () => { table.demo = false; };

  /* Glisser pour tourner (souris et doigt) ; un clic sans mouvement choisit un volume. */
  let tire = null, bouge = false;
  scene.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    tire = { x: e.clientX, a: table.angle, t: performance.now(), dx: 0 }; bouge = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!tire) return;
    const dx = e.clientX - tire.x;
    if (!bouge && Math.abs(dx) > 6) { bouge = true; arreterDemo(); scene.classList.add('tire'); try { scene.setPointerCapture(e.pointerId); } catch {} }
    if (bouge) {
      const now = performance.now(), dt = Math.max(1, now - tire.t) / 1000;
      table.vitesse = ((dx - tire.dx) * 0.32) / dt; tire.dx = dx; tire.t = now;
      poserAngle(tire.a + dx * 0.32);
    }
  });
  const lacher = () => { if (!tire) return; tire = null; scene.classList.remove('tire'); setTimeout(() => { bouge = false; }, 0); };
  window.addEventListener('pointerup', lacher);
  window.addEventListener('pointercancel', lacher);
  scene.addEventListener('click', (e) => { if (bouge) { e.preventDefault(); e.stopPropagation(); } }, true);

  $$('[data-tourner]').forEach((b) => b.addEventListener('click', () => {
    arreterDemo(); table.vitesse = 0;
    const de = table.angle, vers = table.angle + Number(b.dataset.tourner) * 45;
    gsap ? gsap.to({ a: de }, { a: vers, duration: 0.7, ease: 'power3.out', onUpdate() { poserAngle(this.targets()[0].a); } }) : poserAngle(vers);
  }));

  /* Choisir un volume : il se soulève et passe à l'orange, la fiche se remplit. */
  const choisir = (id) => {
    const p = parId[id]; if (!p || !fiche) return;
    $$('.vol', scene).forEach((v) => {
      const oui = v.dataset.vol === id;
      v.classList.toggle('est-choisi', oui);
      if (gsap) gsap.to(v, { '--lev': oui ? 16 : 0, duration: 0.5, ease: 'power3.out' });
    });
    fiche.classList.add('change');
    setTimeout(() => {
      const f = (k) => $(`[data-f="${k}"]`, fiche);
      f('code').textContent = p.code;
      f('prix').textContent = p.prix || ''; f('prix').hidden = !p.prix;
      f('titre').textContent = p.titre;
      f('lieu').textContent = `${p.commune} · ${p.annees}`;
      f('sp').textContent = p.sp;
      f('vb').textContent = p.vb || ''; f('vbBloc').hidden = !p.vb;
      f('mo').textContent = p.mo;
      f('base').textContent = p.base;
      f('lien').setAttribute('href', p.lien);
      const bloc = f('photoBloc');
      if (bloc) {
        bloc.hidden = !p.photo;
        if (p.photo) {
          let img = $('img', bloc);
          if (!img) { img = document.createElement('img'); img.width = 320; img.height = 240; bloc.appendChild(img); }
          img.src = p.photo.src; img.alt = p.photo.alt; img.style.objectPosition = p.photo.cadrage;
        }
      }
      fiche.classList.remove('change');
    }, 220);
  };
  /* Un clic sur un volume le choisit ; ailleurs sur la table, le volume le plus proche du doigt (les petits volumes
     ne font que quelques pixels sur téléphone). */
  const visibles = () => $$('.vol', scene).filter((v) => !v.classList.contains('est-ecarte'));
  scene.addEventListener('click', (e) => {
    if (e.target.closest('.table-outils')) return;
    arreterDemo();
    const direct = e.target.closest('.vol');
    if (direct && !direct.classList.contains('est-ecarte')) { choisir(direct.dataset.vol); return; }
    let meilleur = null, d0 = 70;
    visibles().forEach((v) => {
      const r = $('.f-d', v).getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) - Math.min(r.width, r.height) / 2;
      if (d < d0) { d0 = d; meilleur = v; }
    });
    if (meilleur) choisir(meilleur.dataset.vol);
  });
  /* Survol (souris) : une étiquette suit le pointeur avec le code, le nom et la surface du volume. */
  const etiq = $('[data-etiquette]'), cadre = scene.closest('.table-cadre');
  if (etiq && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let survole = null;
    scene.addEventListener('pointermove', (e) => {
      if (tire && bouge) { etiq.hidden = true; return; }
      const v = e.target.closest('.vol');
      if (!v || v.classList.contains('est-ecarte')) { etiq.hidden = true; survole = null; return; }
      if (v !== survole) {
        survole = v; const p = parId[v.dataset.vol];
        $('[data-e="code"]', etiq).textContent = p.code; $('[data-e="titre"]', etiq).textContent = `${p.titre}, ${p.commune}`; $('[data-e="sp"]', etiq).textContent = p.sp;
      }
      const r = cadre.getBoundingClientRect();
      etiq.hidden = false;
      etiq.style.transform = `translate(${Math.round(e.clientX - r.left + 16)}px, ${Math.round(e.clientY - r.top + 18)}px)`;
    });
    scene.addEventListener('pointerleave', () => { etiq.hidden = true; survole = null; });
  }
  $$('[data-choix]').forEach((b) => b.addEventListener('click', () => {
    arreterDemo();
    const liste = visibles(); const k = liste.findIndex((v) => v.classList.contains('est-choisi'));
    const suivant = liste[(k + Number(b.dataset.choix) + liste.length) % liste.length];
    if (suivant) choisir(suivant.dataset.vol);
  }));

  /* Filtres : les volumes écartés s'enfoncent dans la table (seule leur base reste). */
  $$('[data-filtre]').forEach((b) => b.addEventListener('click', () => {
    arreterDemo();
    const f = b.dataset.filtre;
    $$('[data-filtre]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    $$('.vol', scene).forEach((v, i) => {
      const garde = f === 'tous' || (f === 'en-cours' ? v.dataset.statut === 'en-cours' : v.dataset.type === f);
      v.classList.toggle('est-ecarte', !garde);
      if (gsap) gsap.to(v, { '--h': garde ? 1 : 0.04, duration: 0.7, delay: i * 0.012, ease: garde ? 'back.out(1.6)' : 'power3.inOut' });
      else v.style.setProperty('--h', garde ? 1 : 0.04);
    });
    const premier = $$('.vol', scene).find((v) => f === 'tous' ? v.dataset.vol === 'babl' : (f === 'en-cours' ? v.dataset.statut === 'en-cours' : v.dataset.type === f));
    if (premier && !premier.classList.contains('est-choisi')) {
      const actuel = $('.vol.est-choisi', scene);
      const actuelGarde = actuel && (f === 'tous' || (f === 'en-cours' ? actuel.dataset.statut === 'en-cours' : actuel.dataset.type === f));
      if (!actuelGarde) choisir(premier.dataset.vol);
    }
  }));
}

/* Montée des volumes (intro, arrivée par le voile) : chacun pousse depuis sa base, du plus ancien au plus récent. */
function monterVolumes(delai = 0) {
  if (!gsap) return;
  const vols = $$('.table .vol');
  gsap.fromTo(vols, { '--h': 0.02 }, { '--h': 1, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.045, delay: delai, clearProps: '--h' });
}

/* ---------- Petites animations du métier ---------- */
function cotes() {
  $$('[data-effet="cote"]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power2.inOut', scrollTrigger: { trigger: el.closest('.real'), start: 'top 70%' } });
  });
}

function rangs() {
  const ol = $('.rangs'); if (!ol) return;
  const chiffres = $$('.rang-chiffre', ol);
  gsap.set(chiffres, { yPercent: -70, rotate: -10, opacity: 0 });
  let fait = false;
  ST().create({ trigger: ol, start: 'top 75%', onEnter: () => { if (fait) return; fait = true; gsap.to(chiffres, { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'bounce.out', stagger: 0.18, overwrite: true }); } });
}

function renduTuiles() {
  const carte = $('[data-effet="rendu-tuiles"]'); if (!carte) return;
  const grille = document.createElement('div'); grille.className = 'tuiles'; grille.setAttribute('aria-hidden', 'true');
  const n = 64; for (let i = 0; i < n; i++) grille.appendChild(document.createElement('span'));
  const etiquette = document.createElement('span'); etiquette.className = 'rendu-etat'; etiquette.setAttribute('aria-hidden', 'true'); etiquette.textContent = '0 %';
  carte.append(grille, etiquette);
  const tuiles = [...grille.children];
  /* Ordre en spirale depuis le centre, comme les « buckets » d'un moteur de rendu. */
  const ordre = tuiles.map((t, i) => ({ t, d: Math.hypot((i % 8) - 3.5, Math.floor(i / 8) - 3.5) + Math.random() * 0.6 })).sort((a, b) => a.d - b.d).map((o) => o.t);
  let fait = false;
  ST().create({ trigger: carte, start: 'top 80%', onEnter: lancer });
  function lancer() {
    if (fait) return; fait = true;
    let k = 0;
    const pas = () => {
      if (k > 0) { ordre[k - 1].classList.remove('en-calcul'); ordre[k - 1].classList.add('calcule'); }
      if (k < ordre.length) { ordre[k].classList.add('en-calcul'); etiquette.textContent = `${Math.round((k / ordre.length) * 100)} %`; k++; setTimeout(pas, 34); }
      else { etiquette.textContent = '100 %'; gsap.to(etiquette, { opacity: 0, delay: 0.6, duration: 0.4 }); }
    };
    pas();
  }
}

function rangeeImages() {
  const piste = $('[data-effet="rangee-images"]'); if (!piste || !window.matchMedia('(min-width: 761px)').matches) return;
  gsap.fromTo(piste, { x: 0 }, { x: () => -Math.max(0, piste.scrollWidth - window.innerWidth) * 0.6, ease: 'none',
    scrollTrigger: { trigger: piste.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
}

function joursChantier() {
  const auj = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Zurich' }));
  $$('[data-effet="jours-de-chantier"]').forEach((el) => {
    const d = new Date(el.dataset.debut + 'T00:00:00');
    const jours = Math.max(0, Math.floor((auj - d) / 864e5));
    const n = $('[data-jours]', el), barre = $('.chantier-barre', el);
    n.textContent = jours;
    const semaines = Math.max(1, Math.floor(jours / 7));
    barre.innerHTML = '<i></i>'.repeat(semaines);
    const marques = $$('i', barre);
    gsap.set(marques, { scaleY: 0, transformOrigin: '50% 100%' });
    const o = { v: 0 };
    ST().create({ trigger: el, start: 'top 80%', onEnter: () => {
      gsap.fromTo(o, { v: 0 }, { v: jours, duration: 1.6, ease: 'power2.out', onUpdate: () => { n.textContent = Math.round(o.v); } });
      gsap.to(marques, { scaleY: 1, duration: 0.3, stagger: 1.4 / marques.length, ease: 'power2.out' });
    } });
  });
}

function pointMedian() {
  const a = $('[data-effet="point-median"]'); if (!a) return;
  const p = a.parentElement, f = $('.nom-f', p), pt = $('.point', p);
  const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 82%' } });
  tl.fromTo(a, { x: -40 }, { x: 0, duration: 1.1, ease: 'power3.out' }, 0)
    .fromTo(f, { x: 40 }, { x: 0, duration: 1.1, ease: 'power3.out' }, 0)
    .fromTo(pt, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' }, 0.55);
}

function ondeVevey() {
  const fig = $('.appel .riviera'); if (!fig) return;
  const cercles = $$('.riviera-onde circle', fig);
  ST().create({ trigger: fig, start: 'top 75%', onEnter: () => {
    gsap.fromTo(cercles, { attr: { r: 6 }, opacity: 0.9 }, { attr: { r: 60 }, opacity: 0, duration: 2.2, ease: 'power2.out', stagger: 0.7, repeat: 2 });
    gsap.fromTo('.riviera-points circle', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(2)', delay: 0.3 });
  } });
}

/* ---------- Page Projets ---------- */
function pageProjets() {
  const fiches = $$('.p-fiche'); if (!fiches.length) return;
  const totalEl = $('[data-total]'), bloc = $('[data-effet="surface-cumulee"]');
  const tout = fiches.reduce((s, f) => s + Number(f.dataset.sp), 0);
  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  let courant = tout;
  $$('[data-pf]').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.pf;
    $$('[data-pf]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    const gardees = fiches.filter((x) => f === 'tous' || (f === 'en-cours' ? x.dataset.statut === 'en-cours' : x.dataset.type === f));
    const liste = $('.p-liste');
    const fin = () => {
      fiches.forEach((x) => { x.hidden = !gardees.includes(x); });
      if (gsap) gsap.fromTo(gardees, { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.03, clearProps: 'opacity' });
      window.ScrollTrigger?.refresh();
    };
    gsap ? gsap.to(liste, { opacity: 0.25, duration: 0.15, onComplete: () => { fin(); gsap.to(liste, { opacity: 1, duration: 0.2 }); } }) : fin();
    const cible = gardees.reduce((s, x) => s + Number(x.dataset.sp), 0);
    const o = { v: courant };
    gsap ? gsap.to(o, { v: cible, duration: 0.8, ease: 'power2.out', onUpdate: () => { totalEl.textContent = fmt(o.v); } }) : (totalEl.textContent = fmt(cible));
    courant = cible;
    bloc.style.setProperty('--part', (cible / tout).toFixed(3));
  }));
  /* Tri : plus récents (année puis code) ou plus grands (surface). */
  const liste = $('.p-liste');
  $$('[data-tri]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-tri]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    const cle = b.dataset.tri;
    const tries = [...fiches].sort((a, z) => cle === 'sp' ? Number(z.dataset.sp) - Number(a.dataset.sp) : Number(z.dataset.annee) - Number(a.dataset.annee) || z.dataset.ordre.localeCompare(a.dataset.ordre));
    tries.forEach((f) => liste.appendChild(f));
    if (gsap) gsap.fromTo(tries.filter((f) => !f.hidden), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.02, clearProps: 'opacity' });
    window.ScrollTrigger?.refresh();
  }));
  /* Aperçu au survol (souris) : la photo du projet suit le pointeur le long de l'index. */
  const ap = $('[data-apercu-fenetre]');
  if (ap && gsap && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const vx = gsap.quickTo(ap, 'x', { duration: 0.35, ease: 'power3' }), vy = gsap.quickTo(ap, 'y', { duration: 0.35, ease: 'power3' });
    let img = null;
    fiches.forEach((f) => {
      const ligne = $('summary', f);
      ligne.addEventListener('pointerenter', () => {
        if (!f.dataset.apercu || f.open) { ap.hidden = true; return; }
        if (!img) { img = document.createElement('img'); img.alt = ''; ap.appendChild(img); }
        img.src = f.dataset.apercu; ap.hidden = false;
        gsap.fromTo(ap, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, overwrite: 'auto' });
      });
      ligne.addEventListener('pointerleave', () => { ap.hidden = true; });
      ligne.addEventListener('click', () => { ap.hidden = true; });
    });
    liste.addEventListener('pointermove', (e) => { vx(e.clientX + 24); vy(e.clientY - 120); });
  }
  /* Lien direct vers une fiche : elle s'ouvre sans transition et revient à l'écran. */
  const ouvrir = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const f = id && document.getElementById(id);
    if (f && f.matches('details.p-fiche')) { f.hidden = false; f.open = true; requestAnimationFrame(() => f.scrollIntoView({ block: 'start' })); }
  };
  ouvrir(); window.addEventListener('hashchange', ouvrir);
  /* À l'arrivée dans l'écran, la barre des surfaces se remplit et le total compte jusqu'à 35 578 m². */
  if (gsap) {
    const o = { v: 0 }; let vu = false;
    bloc.style.setProperty('--part', '0'); totalEl.textContent = '0';
    ST().create({ trigger: bloc.closest('section'), start: 'top 70%', onEnter: () => { if (vu) return; vu = true;
      bloc.style.setProperty('--part', '1');
      gsap.fromTo(o, { v: 0 }, { v: tout, duration: 1.2, ease: 'power2.out', onUpdate: () => { totalEl.textContent = fmt(o.v); } }); } });
  }
  /* Bande de photos qui glisse au défilement (ordinateur). */
  const piste = $('[data-effet="bande-photos"]');
  if (piste && gsap && window.matchMedia('(min-width: 761px)').matches) {
    gsap.fromTo(piste, { x: 0 }, { x: () => -Math.max(0, piste.scrollWidth - window.innerWidth) * 0.7, ease: 'none',
      scrollTrigger: { trigger: piste, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
  }
}

/* Compteur de l'ouverture des projets : 0 → 20. */
function vingt() {
  const n = $('[data-effet="vingt"]'); if (!n || !gsap) return;
  const o = { v: 0 };
  gsap.fromTo(o, { v: 0 }, { v: 20, duration: 1.1, ease: 'power3.out', onUpdate: () => { n.textContent = String(Math.round(o.v)); } });
  gsap.fromTo(n, { yPercent: 18 }, { yPercent: 0, duration: 1.1, ease: 'power3.out' });
}

/* ---------- Page Le bureau ---------- */
function voletPortrait() {
  const fig = $('.b-ouv-media'); if (!fig || !gsap) { document.documentElement.classList.add('volet-pose'); return; }
  gsap.fromTo(fig, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.1, ease: 'power3.inOut', onComplete: () => { document.documentElement.classList.add('volet-pose'); gsap.set(fig, { clearProps: 'clipPath' }); } });
}
function demenagement() {
  const pt = $('[data-effet="demenagement"]'), chemin = $('.dm-chemin'); if (!pt || !chemin || !gsap) return;
  const L = chemin.getTotalLength(); const N = 48;
  const table = Array.from({ length: N + 1 }, (_, i) => chemin.getPointAtLength((L * i) / N));
  ST().create({ trigger: pt.closest('section'), start: 'top 70%', end: 'bottom 60%', scrub: 0.5, onUpdate: (s) => {
    const k = Math.min(N, Math.round(s.progress * N)); pt.setAttribute('cx', table[k].x.toFixed(1)); pt.setAttribute('cy', table[k].y.toFixed(1));
    pt.style.transform = `scale(${1 + Math.sin(s.progress * Math.PI) * 0.35})`;
  } });
  pt.style.transformBox = 'fill-box'; pt.style.transformOrigin = '50% 50%';
}

/* ---------- Page Visualisations ---------- */
function tuilesSur(figure, { pas = 30, etiquette = true } = {}) {
  const grille = document.createElement('div'); grille.className = 'tuiles'; grille.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 64; i++) grille.appendChild(document.createElement('span'));
  figure.appendChild(grille); figure.classList.add('tuiles-pretes');
  let lab = null;
  if (etiquette) { lab = document.createElement('span'); lab.className = 'rendu-etat'; lab.setAttribute('aria-hidden', 'true'); lab.textContent = '0 %'; figure.appendChild(lab); }
  const ordre = [...grille.children].map((t, i) => ({ t, d: Math.hypot((i % 8) - 3.5, Math.floor(i / 8) - 3.5) + Math.random() * 0.6 })).sort((a, b) => a.d - b.d).map((o) => o.t);
  return () => new Promise((fin) => {
    let k = 0;
    const tour = () => {
      if (k > 0) { ordre[k - 1].classList.remove('en-calcul'); ordre[k - 1].classList.add('calcule'); }
      if (k < ordre.length) { ordre[k].classList.add('en-calcul'); if (lab) lab.textContent = `${Math.round((k / ordre.length) * 100)} %`; k++; setTimeout(tour, pas); }
      else { if (lab) { lab.textContent = '100 %'; gsap?.to(lab, { opacity: 0, delay: 0.5, duration: 0.4 }); } grille.remove(); fin(); }
    };
    tour();
  });
}
let lancerOuvertureViz = null;
function pageVisualisations() {
  const ouv = $('[data-effet="visionneuse-tuiles"]');
  if (ouv && !document.documentElement.matches('[data-arrivee="retour"]')) lancerOuvertureViz = tuilesSur(ouv, { pas: 16 });
  const liens = $$('[data-visionneuse]'); if (!liens.length) return;
  const fen = $('[data-visionneuse-fenetre]'), leg = $('[data-vis-legende]', fen);
  /* L'image de la visionneuse n'existe qu'une fois ouverte (jamais de balise img sans source). */
  let img = null;
  let i = 0, retour = null;
  const montrer = (n) => {
    i = (n + liens.length) % liens.length;
    const src = $('img', liens[i]);
    if (!img) { const boite = document.createElement('span'); boite.className = 'vis-boite'; img = document.createElement('img'); boite.appendChild(img); $('[data-vis-cadre]', fen).prepend(boite); }
    /* La plus grande variante annoncée par la vignette. */
    const grande = (src.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(/\s+/)).filter((x) => x[0]).sort((a, z) => parseInt(z[1]) - parseInt(a[1]))[0];
    img.src = grande ? grande[0] : (src.currentSrc || src.src);
    $('.vis-boite .tuiles', fen)?.remove();
    tuilesSur(img.parentElement, { pas: 7, etiquette: false })();
    img.alt = liens[i].getAttribute('aria-label') || ''; leg.textContent = `${i + 1} / ${liens.length} · ${img.alt}`;
    history.replaceState(null, '', `#image-${i + 1}`);
  };
  const ouvrir = (n) => {
    retour = document.activeElement; fen.hidden = false; montrer(n);
    document.documentElement.classList.add('defilement-bloque');
    gsap?.fromTo(fen, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    $('[data-vis-fermer]', fen).focus();
  };
  const fermer = () => {
    fen.hidden = true; document.documentElement.classList.remove('defilement-bloque');
    history.replaceState(null, '', location.pathname + location.search);
    (retour || liens[i]).focus?.();
  };
  liens.forEach((l, n) => l.addEventListener('click', (e) => { e.preventDefault(); ouvrir(n); }));
  $$('[data-vis]', fen).forEach((b) => b.addEventListener('click', () => montrer(i + Number(b.dataset.vis))));
  $('[data-vis-fermer]', fen).addEventListener('click', fermer);
  fen.addEventListener('click', (e) => { if (e.target === fen) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (fen.hidden) return;
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowRight') montrer(i + 1);
    else if (e.key === 'ArrowLeft') montrer(i - 1);
    else if (e.key === 'Tab') {
      const f = $$('button', fen); const p = f[0], d = f[f.length - 1];
      if (e.shiftKey && document.activeElement === p) { e.preventDefault(); d.focus(); } else if (!e.shiftKey && document.activeElement === d) { e.preventDefault(); p.focus(); }
    }
  });
  let x0 = null;
  fen.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  fen.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) montrer(i + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  const m = location.hash.match(/^#image-(\d+)$/);
  if (m) ouvrir(Number(m[1]) - 1);
}

/* ---------- Démarrage ---------- */
demarrer({
  preparer() {
    initTable();
    if (!gsap || !ST()) return;
    cotes(); rangs(); renduTuiles(); rangeeImages(); joursChantier(); pointMedian(); ondeVevey();
    pageProjets(); demenagement(); pageVisualisations();
  },
  /* Intro (moins de 3 s) : le mot-symbole a·w·ar se pose, glisse jusqu'à la table et ouvre le panneau en cercle ;
     les volumes poussent ensuite un à un pendant que le titre monte. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6 })
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.85);
    versObjet(tl, { a: 1.0 });
    if ($('.table')) {
      tl.call(() => monterVolumes(0), null, 1.35);
      tl.call(titreArrive, null, 1.5);
    } else tl.call(titreArrive, null, 1.55);
    tl.call(vingt, null, 1.4);
    tl.call(voletPortrait, null, 1.35);
    tl.call(() => lancerOuvertureViz?.(), null, 1.3);
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('titre-pose', 'volet-pose');
    $('.v-ouv-media .tuiles')?.remove(); $('.v-ouv-media .rendu-etat')?.remove();
  },
  arrivee() {
    if ($('.table')) monterVolumes(0.1);
    vingt(); voletPortrait(); lancerOuvertureViz?.();
    titreArrive();
  },
});

function titreArrive() {
  const lignes = $$('.tl-in');
  if (!gsap || !lignes.length) { document.documentElement.classList.add('titre-pose'); return; }
  gsap.fromTo(lignes, { yPercent: 55, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', onComplete: () => { document.documentElement.classList.add('titre-pose'); gsap.set(lignes, { clearProps: 'transform,opacity' }); } });
}
