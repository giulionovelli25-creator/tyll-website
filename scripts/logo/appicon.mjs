// The app icon fixed around the untouched check (6 Dec 2026, the owner: "fix everything but the tick"). The check is the
// official SHORT and LONG from src/config/mark.ts, never redrawn. What is fixed: a full-bleed square (the phone rounds it),
// clean vectors instead of a blurred picture, the site's own colours (no warm near-black or off-white), the check centred
// by eye (between its box and its visual mass), and one icon for every place (home screen, browser tab, demo, profiles).
// Three versions: A ink (a white check on ink, as the browser tab already is), B white, C silver with the site's real wave.
// Writes assets/logo/appicon/<version>/ (app-icon-1024.png, apple-touch-icon-180.png, icon-512.png, favicon.svg,
// favicon.ico, icon.svg) and assets/logo/appicon/compare.png. Nothing on the site changes until the owner picks one.
// Run: PATH="$HOME/.local/share/node-lts/bin:$PATH" node scripts/logo/appicon.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { SHORT, LONG } from '../../src/config/mark.ts';
import { wave, ROOT, fontsCss, mix } from '../print/lib.mjs';

const R = (p) => `${ROOT}/${p}`;
const OUT = R('assets/logo/appicon/');
const css = readFileSync(R('src/styles/global.css'), 'utf8');
const tok = (n) => css.match(new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`))[1];
const INK = tok('ink'), WHITE = '#ffffff', SILVER_L = tok('silver-light'), SILVER = tok('silver');

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();

// The check's box and its visual mass, measured from the real paths at 1000 px
await page.setViewport({ width: 1000, height: 1000 });
await page.setContent('<canvas width="1000" height="1000"></canvas>');
const mass = await page.evaluate(({ s, l }) => {
  const c = document.querySelector('canvas').getContext('2d');
  const k = 12;
  c.scale(k, k);
  c.fill(new Path2D(s)); c.fill(new Path2D(l));
  const d = c.getImageData(0, 0, 1000, 1000).data;
  let n = 0, sx = 0, sy = 0, x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0;
  for (let y = 0; y < 1000; y++) for (let x = 0; x < 1000; x++) {
    const a = d[(y * 1000 + x) * 4 + 3];
    if (a > 0) { n += a; sx += x * a; sy += y * a; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  }
  return { cx: sx / n / k, cy: sy / n / k, box: [x0 / k, y0 / k, (x1 + 1) / k, (y1 + 1) / k] };
}, { s: SHORT, l: LONG });

// Place the check in a square of side S: `share` of the side wide, centred halfway between its box and its mass
const place = (S, share) => {
  const [x0, y0, x1, y1] = mass.box;
  const k = (S * share) / (x1 - x0);
  const ox = ((x0 + x1) / 2 + mass.cx) / 2, oy = ((y0 + y1) / 2 + mass.cy) / 2;
  return `translate(${(S / 2 - ox * k).toFixed(2)} ${(S / 2 - oy * k).toFixed(2)}) scale(${k.toFixed(4)})`;
};
const check = (S, share, fill, lift = false) => {
  const glow = lift?.glow ?? tok('home-accent'), glowO = lift?.glowO ?? 0.55, shade = lift?.shade ?? 0.55;
  if (!lift) return `<g transform="${place(S, share)}" fill="${fill}"><path d="${SHORT}"/><path d="${LONG}"/></g>`;
  // the check lifted off the ground: a soft shadow under it and a faint indigo light around it; its shape and white unchanged
  const id = `lift${S}${share}${glow.slice(1)}`.replace('.', '');
  return `<defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="${S * 0.022}"/><feOffset dy="${S * 0.018}" result="b"/><feFlood flood-color="${tok('night-0')}" flood-opacity="${shade}"/><feComposite in2="b" operator="in" result="s"/><feGaussianBlur in="SourceAlpha" stdDeviation="${S * 0.05}" result="g0"/><feFlood flood-color="${glow}" flood-opacity="${glowO}"/><feComposite in2="g0" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${id})"><g transform="${place(S, share)}" fill="${fill}"><path d="${SHORT}"/><path d="${LONG}"/></g></g>`;
};

// The site's real wave (src/scripts/wave.ts), as fine vector threads on the silver ground, clipped to the square
const silverWave = (S, stroke = 0.0026, strength = 1.9) => {
  const w = wave({ id: `w${stroke}`, ground: SILVER_L, s: S / 1150, sy: S / 1500, tx: -S * 0.08, ty: S * 0.42, stroke: S * stroke, phase: 0.3, light: true, strength });
  return `<defs>${w.defs}</defs><g opacity="0.9">${w.body}</g>`;
};

const NIGHT0 = tok('night-0'), NIGHT1 = tok('night-1'), NIGHT2 = tok('night-2'), INDIGO = tok('home-accent'), BAND = tok('home-band');
// The site's wave as bright threads on a dark ground, sweeping under the check
const nightWave = (S, ground, strength = 1.35, stroke = 0.0026) => {
  const w = wave({ id: `n${ground.slice(1)}${stroke}`, ground, s: S / 1150, sy: S / 1500, tx: -S * 0.08, ty: S * 0.42, stroke: S * stroke, phase: 0.3, strength });
  return `<defs>${w.defs}</defs>${w.body}`;
};
// Every version paints its ground into a square of side S (defs ids are made unique per call with u)
const VERSIONS = [
  { id: 'a-ink', name: 'A \u00b7 Flat ink', note: 'Last round\u2019s pick: clean, but a black box.', fg: WHITE,
    ground: (S) => `<rect width="${S}" height="${S}" fill="${INK}"/>` },
  { id: 'd-night-wave', name: 'D \u00b7 Night and wave', note: 'The night blue with the site\u2019s silver wave sweeping under the check, as in the closing sections of the website.', fg: WHITE,
    ground: (S, u) => `<defs><linearGradient id="g${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NIGHT2}"/><stop offset="1" stop-color="${NIGHT0}"/></linearGradient></defs><rect width="${S}" height="${S}" fill="url(#g${u})"/>${nightWave(S, NIGHT1, 2.4)}` },
  { id: 'e-indigo-light', name: 'E \u00b7 Ink and indigo light', note: 'Ink with a soft light of the homepage\u2019s indigo rising behind the check. Depth without any extra shape.', fg: WHITE,
    ground: (S, u) => `<defs><radialGradient id="r${u}" cx="0.62" cy="0.36" r="0.78"><stop offset="0" stop-color="${INDIGO}"/><stop offset="0.45" stop-color="${BAND}"/><stop offset="1" stop-color="${NIGHT0}"/></radialGradient></defs><rect width="${S}" height="${S}" fill="url(#r${u})"/>` },
  { id: 'f-indigo-wave', name: 'F \u00b7 Indigo and wave', note: 'The homepage\u2019s deep indigo, lighter at the top, with the silver wave. The most colour, still calm.', fg: WHITE,
    ground: (S, u) => `<defs><linearGradient id="f${u}" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="${INDIGO}"/><stop offset="0.6" stop-color="${BAND}"/><stop offset="1" stop-color="${NIGHT0}"/></linearGradient></defs><rect width="${S}" height="${S}" fill="url(#f${u})"/>${nightWave(S, BAND, 1.25)}` },
  { id: 'g-mix', name: 'G \u00b7 Mix of E and F', note: 'E\u2019s indigo light rising behind the check, with F\u2019s silver wave sweeping softly under it.', fg: WHITE,
    ground: (S, u) => `<defs><radialGradient id="m${u}" cx="0.6" cy="0.34" r="0.82"><stop offset="0" stop-color="${INDIGO}"/><stop offset="0.5" stop-color="${BAND}"/><stop offset="1" stop-color="${NIGHT0}"/></radialGradient></defs><rect width="${S}" height="${S}" fill="url(#m${u})"/><g opacity="0.85">${nightWave(S, BAND, 1.6)}</g>` },
  { id: 'h-final', name: 'H \u00b7 Final', note: 'G, finished: a brighter indigo light behind the check, the wave as a soft silver band that stays clean when small, a faint sheen at the top, and the check lifted by a soft shadow. Its shape and white are unchanged.', fg: WHITE, lift: true,
    // a 16 px tab has no room for the wave: the light alone
    tabGround: (S, u) => `<defs><radialGradient id="ht${u}" cx="0.6" cy="0.33" r="0.85"><stop offset="0" stop-color="${INDIGO}"/><stop offset="0.18" stop-color="${INDIGO}"/><stop offset="0.58" stop-color="${BAND}"/><stop offset="1" stop-color="${NIGHT0}"/></radialGradient></defs><rect width="${S}" height="${S}" fill="url(#ht${u})"/>`,
    ground: (S, u) => `<defs><radialGradient id="h${u}" cx="0.6" cy="0.33" r="0.85"><stop offset="0" stop-color="${INDIGO}"/><stop offset="0.18" stop-color="${INDIGO}"/><stop offset="0.58" stop-color="${BAND}"/><stop offset="1" stop-color="${NIGHT0}"/></radialGradient><linearGradient id="t${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.14"/><stop offset="0.32" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs><rect width="${S}" height="${S}" fill="url(#h${u})"/><g opacity="0.8">${nightWave(S, BAND, 1.5, 0.0055)}</g><rect width="${S}" height="${S}" fill="url(#t${u})"/>` },
];
// H's treatment (a light behind the check, the wave as a soft band, a sheen at the top, the check lifted) on other grounds
const lit = ({ id, name, note, c0, c1, c2, fg, lift, dark = true }) => {
  const radial = (u, k) => `<radialGradient id="${k}${u}" cx="0.6" cy="0.33" r="0.85"><stop offset="0" stop-color="${c0}"/><stop offset="0.2" stop-color="${c0}"/><stop offset="0.6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
  const sheen = (u) => `<linearGradient id="t${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="${dark ? 0.12 : 0.5}"/><stop offset="0.32" stop-color="#ffffff" stop-opacity="0"/></linearGradient>`;
  return {
    id, name, note, fg, lift,
    tabGround: (S, u) => `<defs>${radial(u, 'q')}</defs><rect width="${S}" height="${S}" fill="url(#q${u})"/>`,
    ground: (S, u) => `<defs>${radial(u, 'h')}${sheen(u)}</defs><rect width="${S}" height="${S}" fill="url(#h${u})"/><g opacity="${dark ? 0.8 : 0.9}">${dark ? nightWave(S, c1, 1.5, 0.0055) : silverWave(S, 0.0055, 2.2)}</g><rect width="${S}" height="${S}" fill="url(#t${u})"/>`,
  };
};
VERSIONS.push(
  lit({ id: 'i-night', name: 'I \u00b7 Night', note: 'H\u2019s light, wave and lifted check on the website\u2019s night blue, which is nearly black.', c0: tok('night-3'), c1: NIGHT1, c2: NIGHT0, fg: WHITE, lift: { glow: '#ffffff', glowO: 0.14, shade: 0.6 } }),
  lit({ id: 'j-graphite', name: 'J \u00b7 Graphite', note: 'The same on a graphite grey, like brushed dark metal. Black and silver, no colour.', c0: tok('graphite'), c1: '#1f2228', c2: tok('night-0'), fg: WHITE, lift: { glow: '#ffffff', glowO: 0.12, shade: 0.6 } }),
  lit({ id: 'k-silver', name: 'K \u00b7 Silver', note: 'The same in silver: a light silver ground, its wave in deeper silver, and the check in ink, as on the website.', c0: '#ffffff', c1: SILVER_L, c2: tok('sand-500'), fg: INK, dark: false, lift: { glow: '#ffffff', glowO: 0.9, shade: 0.28 } }),
);
// K with gloss: polished silver. A diagonal sweep from white to deep silver, a bright highlight at the top left, a glass-like
// reflection across the upper half (`cap`), a soft darker foot, the deeper silver wave, and the ink check lifted.
const glossy = ({ id, name, note, cap, contrast, streak, bottom = 'wave' }) => ({
  id, name, note, fg: INK, lift: { glow: '#ffffff', glowO: 0.9, shade: 0.3 },
  tabGround: (S, u) => `<defs><linearGradient id="gb${u}" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="${SILVER_L}"/><stop offset="1" stop-color="${contrast}"/></linearGradient></defs><rect width="${S}" height="${S}" fill="url(#gb${u})"/>`,
  ground: (S, u) => `<defs>
    <linearGradient id="gb${u}" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.3" stop-color="${SILVER_L}"/><stop offset="0.68" stop-color="${SILVER}"/><stop offset="1" stop-color="${contrast}"/></linearGradient>
    <linearGradient id="gs${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0.3" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.42" stop-color="#ffffff" stop-opacity="0.75"/><stop offset="0.47" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="0.6" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
    <radialGradient id="gh${u}" cx="0.24" cy="0.12" r="0.55"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
    <linearGradient id="gc${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="${cap}"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.04"/></linearGradient>
    <linearGradient id="gf${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="${tok('night-1')}" stop-opacity="0"/><stop offset="1" stop-color="${tok('night-1')}" stop-opacity="0.14"/></linearGradient>
  </defs>
  <rect width="${S}" height="${S}" fill="url(#gb${u})"/>
  ${bottom === 'ridges' ? under('ridges-light', S, u, SILVER_L, contrast) : `<g opacity="0.95">${silverWave(S, 0.0055, 2.6)}</g>`}
  <rect width="${S}" height="${S}" fill="url(#gf${u})"/>
  <rect width="${S}" height="${S}" fill="url(#gh${u})"/>
  ${streak ? `<rect width="${S}" height="${S}" fill="url(#gs${u})"/>` : ''}
  ${cap ? `<path d="M0 0H${S}V${S * 0.34}C${S * 0.72} ${S * 0.5} ${S * 0.3} ${S * 0.54} 0 ${S * 0.6}Z" fill="url(#gc${u})"/><path d="M0 ${S * 0.6}C${S * 0.3} ${S * 0.54} ${S * 0.72} ${S * 0.5} ${S} ${S * 0.34}" fill="none" stroke="#ffffff" stroke-opacity="${cap * 0.9}" stroke-width="${S * 0.004}"/>` : ''}`,
});
VERSIONS.push(
  glossy({ id: 'k2-gloss', name: 'K2 \u00b7 Polished silver', note: 'Polished metal: a deeper silver body from bright white to deep silver, a highlight at the top left and one diagonal streak of light.', cap: 0, contrast: tok('silver-deep'), streak: true }),
  // the white version of the matched app icon (6 Dec 2026): polished silver-white, the misty ridges, the ink check
  glossy({ id: 'w-mountains', name: 'White, mountains', note: 'Polished white with the misty ridges.', cap: 0, contrast: tok('silver-deep'), streak: true, bottom: 'ridges' }),
  glossy({ id: 'k3-high-gloss', name: 'K3 \u00b7 High gloss', note: 'Glass over metal: the same deeper silver with a bright glass-like reflection over the upper half, ending on a thin bright edge.', cap: 0.8, contrast: tok('silver-deep') }),
);
// K2's polish (a sweep from a lit corner to a deep one, a highlight at the top left, one diagonal streak of light, the
// wave as a soft band, a darker foot) on a dark colour, with the white check lifted. c is the colour; the lit corner is
// that colour mixed toward white, the deep corner toward the night.
// What sits under the check in place of the wave (6 Dec 2026, the owner: not sure about the wave, "try something else")
// 'ridges': two misty mountain ridges at the foot, like the LinkedIn banner; 'horizon': a low light, like its sun
const ridge = (S, base, amp, seed, rough) => {
  const pts = [];
  for (let i = 0; i <= 160; i++) {
    const x = i / 160;
    const y = base - amp * (0.55 * Math.sin(x * 5.2 + seed) + 0.3 * Math.sin(x * 11.7 + seed * 2.1) + 0.15 * Math.sin(x * 23 + seed)) - rough * Math.abs(Math.sin(x * 160 + seed * 7)) ;
    pts.push(`${(x * S).toFixed(1)} ${(y * S).toFixed(1)}`);
  }
  return `M0 ${S}L${pts.join('L')}L${S} ${S}Z`;
};
const under = (kind, S, u, c, deep) => {
  // on a light ground the ridges are silver: the far one a touch darker than the sky, the near one deeper silver
  if (kind === 'ridges-light') return `<defs>
      <linearGradient id="lf${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.68" stop-color="${mix(SILVER, tok('silver-deep'), 0.4)}"/><stop offset="1" stop-color="${mix(SILVER, tok('silver-deep'), 0.7)}"/></linearGradient>
      <linearGradient id="ln${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.78" stop-color="${mix(tok('silver-deep'), tok('steel'), 0.3)}"/><stop offset="1" stop-color="${mix(tok('silver-deep'), tok('steel'), 0.6)}"/></linearGradient>
      <linearGradient id="lm${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.7" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.83" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="0.93" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      <filter id="lb${u}"><feGaussianBlur stdDeviation="${S * 0.0018}"/></filter></defs>
    <path d="${ridge(S, 0.79, 0.045, 1.3, 0.0012)}" fill="url(#lf${u})" filter="url(#lb${u})"/>
    <rect width="${S}" height="${S}" fill="url(#lm${u})"/>
    <path d="${ridge(S, 0.9, 0.04, 4.1, 0.002)}" fill="url(#ln${u})" filter="url(#lb${u})"/>`;
  if (kind === 'ridges') return `<defs>
      <linearGradient id="rf${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.68" stop-color="${mix(c, tok('night-0'), 0.12)}"/><stop offset="1" stop-color="${mix(c, tok('night-0'), 0.3)}"/></linearGradient>
      <linearGradient id="rn${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.78" stop-color="${mix(c, tok('night-0'), 0.45)}"/><stop offset="1" stop-color="${mix(c, tok('night-0'), 0.7)}"/></linearGradient>
      <linearGradient id="rm${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.7" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.82" stop-color="#ffffff" stop-opacity="0.16"/><stop offset="0.92" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      <filter id="rb${u}"><feGaussianBlur stdDeviation="${S * 0.0018}"/></filter></defs>
    <path d="${ridge(S, 0.79, 0.045, 1.3, 0.0012)}" fill="url(#rf${u})" filter="url(#rb${u})"/>
    <rect width="${S}" height="${S}" fill="url(#rm${u})"/>
    <path d="${ridge(S, 0.9, 0.04, 4.1, 0.002)}" fill="url(#rn${u})" filter="url(#rb${u})"/>`;
  if (kind === 'horizon') return `<defs>
      <radialGradient id="hz${u}" cx="0.64" cy="0.8" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="0.5"/><stop offset="0.3" stop-color="${mix(c, '#ffffff', 0.55)}" stop-opacity="0.26"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
      <linearGradient id="hb${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.66" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.8" stop-color="#ffffff" stop-opacity="0.16"/><stop offset="0.94" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>
    <rect width="${S}" height="${S}" fill="url(#hz${u})"/><rect width="${S}" height="${S}" fill="url(#hb${u})"/>`;
  if (kind === 'none') return '';
  return `<g opacity="0.85">${nightWave(S, c, 1.5, 0.0055)}</g>`;
};
const polishedDark = ({ id, name, note, c, bottom = 'wave' }) => {
  const lit = mix(c, '#ffffff', 0.22), deep = mix(c, tok('night-0'), 0.62);
  const body = (u) => `<linearGradient id="pb${u}" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="${lit}"/><stop offset="0.45" stop-color="${c}"/><stop offset="1" stop-color="${deep}"/></linearGradient>`;
  return {
    id, name, note, fg: WHITE, lift: { glow: '#ffffff', glowO: 0.1, shade: 0.55 },
    tabGround: (S, u) => `<defs>${body(u)}</defs><rect width="${S}" height="${S}" fill="url(#pb${u})"/>`,
    ground: (S, u) => `<defs>${body(u)}
      <radialGradient id="ph${u}" cx="0.22" cy="0.1" r="0.55"><stop offset="0" stop-color="#ffffff" stop-opacity="0.26"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
      <linearGradient id="ps${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0.3" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.43" stop-color="#ffffff" stop-opacity="0.16"/><stop offset="0.47" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="0.6" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      <linearGradient id="pf${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.25"/></linearGradient>
    </defs>
    <rect width="${S}" height="${S}" fill="url(#pb${u})"/>
    ${bottom === 'ridges' ? '' : `<rect width="${S}" height="${S}" fill="url(#pf${u})"/>`}
    ${under(bottom, S, u, c, deep)}
    <rect width="${S}" height="${S}" fill="url(#ph${u})"/>
    <rect width="${S}" height="${S}" fill="url(#ps${u})"/>`,
  };
};
VERSIONS.push(
  polishedDark({ id: 'p-black', name: 'Polished black', note: 'K2\u2019s polish on graphite: like a black glass phone.', c: tok('graphite') }),
  polishedDark({ id: 'p-teal', name: 'Deep teal', note: 'The product\u2019s own teal (Stock and waste in the software).', c: tok('demo-teal') }),
  // the ridge blue of the owner's LinkedIn banner (6 Dec 2026), for the LinkedIn picture
  polishedDark({ id: 'p-ridge', name: 'Ridge blue', note: 'The ridge blue of the LinkedIn banner.', c: '#3c5e85' }),
  // the app icon matched to the LinkedIn picture (6 Dec 2026): polished black, the misty ridges in place of the wave
  polishedDark({ id: 'p-black-mountains', name: 'Polished black, mountains', note: 'Polished black with the misty ridges of the LinkedIn picture.', c: tok('graphite'), bottom: 'ridges' }),
  polishedDark({ id: 'p-ridge-clean', name: 'Ridge blue, clean', note: 'No wave: only the polish.', c: '#3c5e85', bottom: 'none' }),
  polishedDark({ id: 'p-ridge-mountains', name: 'Ridge blue, mountains', note: 'Two misty ridges at the foot, like the banner.', c: '#3c5e85', bottom: 'ridges' }),
  polishedDark({ id: 'p-ridge-horizon', name: 'Ridge blue, horizon light', note: 'A low light at the foot, like the banner\u2019s sun.', c: '#3c5e85', bottom: 'horizon' }),
  polishedDark({ id: 'p-blue', name: 'Purchasing blue', note: 'The product\u2019s blue (Purchasing in the software): a true blue, not the indigo.', c: tok('tone-blue') }),
);
// White and silver backgrounds for the ink check (6 Dec 2026, the owner: "try with some other background and keep it white
// and silver"). Each is only white and the site's silvers; the check is lifted by a soft shadow.
const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const whiteLift = { glow: '#ffffff', glowO: 0.9, shade: 0.28 };
const DEEP = tok('silver-deep');
const lightish = (id, name, note, paint) => ({ id, name, note, fg: INK, lift: whiteLift, ground: paint, tabGround: paint });
VERSIONS.push(
  lightish('s-brushed', 'Brushed metal', 'Fine brushed lines like aluminium, a soft light at the top left.', (S, u) => {
    const r = rand(7), lines = [];
    for (let y = 0; y < S; y += S / 340) {
      const o = (r() * 0.16).toFixed(3), white = r() > 0.5;
      lines.push(`<rect y="${y.toFixed(1)}" width="${S}" height="${(S / 680).toFixed(2)}" fill="${white ? '#ffffff' : DEEP}" opacity="${o}"/>`);
    }
    return `<defs><linearGradient id="bm${u}" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="${SILVER_L}"/><stop offset="1" stop-color="${SILVER}"/></linearGradient>
      <radialGradient id="bh${u}" cx="0.25" cy="0.15" r="0.6"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
      <linearGradient id="bs${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0.34" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.46" stop-color="#ffffff" stop-opacity="0.7"/><stop offset="0.58" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>
      <rect width="${S}" height="${S}" fill="url(#bm${u})"/>${lines.join('')}<rect width="${S}" height="${S}" fill="url(#bh${u})"/><rect width="${S}" height="${S}" fill="url(#bs${u})"/>`;
  }),
  // the pick (7 Dec 2026, the owner: "pick the best one that is a 10"): brushed aluminium done as the real thing reflects,
  // the light stretched along the brushing (a bright band high up, a soft darker band low down), no diagonal streak
  lightish('s-brushed-final', 'Brushed aluminium', 'Brushed metal as it really reflects: light stretched along the brushing.', (S, u) => {
    const r = rand(11), lines = [];
    for (let y = 0; y < S; y += S / 420) {
      const o = (0.03 + r() * 0.13).toFixed(3), white = r() > 0.45;
      lines.push(`<rect y="${y.toFixed(1)}" width="${S}" height="${(S / 840).toFixed(2)}" fill="${white ? '#ffffff' : DEEP}" opacity="${o}"/>`);
    }
    return `<defs>
      <linearGradient id="ab${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(SILVER_L, '#ffffff', 0.4)}"/><stop offset="0.3" stop-color="#ffffff"/><stop offset="0.62" stop-color="${SILVER_L}"/><stop offset="1" stop-color="${mix(SILVER, DEEP, 0.25)}"/></linearGradient>
      <radialGradient id="ah${u}" cx="0.5" cy="0.27" r="0.62" gradientTransform="translate(0 0.22) scale(1 0.2) translate(0 -0.22)"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
      <radialGradient id="ad${u}" cx="0.5" cy="0.8" r="0.7" gradientTransform="translate(0 0.8) scale(1 0.22) translate(0 -0.8)"><stop offset="0" stop-color="${DEEP}" stop-opacity="0.3"/><stop offset="1" stop-color="${DEEP}" stop-opacity="0"/></radialGradient>
      <radialGradient id="av${u}" cx="0.5" cy="0.5" r="0.75"><stop offset="0.65" stop-color="${DEEP}" stop-opacity="0"/><stop offset="1" stop-color="${DEEP}" stop-opacity="0.22"/></radialGradient></defs>
      <rect width="${S}" height="${S}" fill="url(#ab${u})"/>${lines.join('')}
      <rect width="${S}" height="${S}" fill="url(#ad${u})"/><rect width="${S}" height="${S}" fill="url(#ah${u})"/><rect width="${S}" height="${S}" fill="url(#av${u})"/>`;
  }),
  lightish('s-pearl', 'Pearl', 'Soft white light behind the check, fading to silver at the edges.', (S, u) =>
    `<defs><radialGradient id="pr${u}" cx="0.42" cy="0.36" r="0.8"><stop offset="0" stop-color="#ffffff"/><stop offset="0.35" stop-color="#ffffff"/><stop offset="0.7" stop-color="${SILVER_L}"/><stop offset="1" stop-color="${SILVER}"/></radialGradient>
      <radialGradient id="pr2${u}" cx="0.82" cy="0.86" r="0.45"><stop offset="0" stop-color="${DEEP}" stop-opacity="0.35"/><stop offset="1" stop-color="${DEEP}" stop-opacity="0"/></radialGradient></defs>
      <rect width="${S}" height="${S}" fill="url(#pr${u})"/><rect width="${S}" height="${S}" fill="url(#pr2${u})"/>`),
  lightish('s-frost', 'Frosted glass', 'Blurred silver light behind frosted white, like a glass panel.', (S, u) =>
    `<defs><filter id="fb${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${S * 0.09}"/></filter></defs>
      <rect width="${S}" height="${S}" fill="${SILVER_L}"/>
      <g filter="url(#fb${u})"><circle cx="${S * 0.18}" cy="${S * 0.2}" r="${S * 0.3}" fill="#ffffff"/><circle cx="${S * 0.85}" cy="${S * 0.3}" r="${S * 0.26}" fill="${SILVER}"/><circle cx="${S * 0.3}" cy="${S * 0.92}" r="${S * 0.32}" fill="${DEEP}"/><circle cx="${S * 0.88}" cy="${S * 0.9}" r="${S * 0.22}" fill="#ffffff"/></g>
      <rect width="${S}" height="${S}" fill="#ffffff" opacity="0.28"/>`),
  // frosted glass with lines (11 Dec 2026, the owner: "try the frosted glass one but with lines")
  ...(() => {
    const frost = (S, u) => `<defs><filter id="fb${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${S * 0.09}"/></filter></defs>
      <rect width="${S}" height="${S}" fill="${SILVER_L}"/>
      <g filter="url(#fb${u})"><circle cx="${S * 0.18}" cy="${S * 0.2}" r="${S * 0.3}" fill="#ffffff"/><circle cx="${S * 0.85}" cy="${S * 0.3}" r="${S * 0.26}" fill="${SILVER}"/><circle cx="${S * 0.3}" cy="${S * 0.92}" r="${S * 0.32}" fill="${DEEP}"/><circle cx="${S * 0.88}" cy="${S * 0.9}" r="${S * 0.22}" fill="#ffffff"/></g>
      <rect width="${S}" height="${S}" fill="#ffffff" opacity="0.28"/>`;
    // reeded glass: vertical ribs, each lit on one side and shaded on the other
    // k: strength of the ribs (1 is the first, strong version); n: how many across
    const reeds = (S, u, k = 1, n = 30) => {
      const w = S / n;
      return `<defs><linearGradient id="rd${u}${n}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="${(0.55 * k).toFixed(3)}"/><stop offset="0.45" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.8" stop-color="${DEEP}" stop-opacity="${(0.16 * k).toFixed(3)}"/><stop offset="1" stop-color="${DEEP}" stop-opacity="${(0.28 * k).toFixed(3)}"/></linearGradient></defs>`
        + Array.from({ length: n }, (_, i) => `<rect x="${(i * w).toFixed(2)}" width="${w.toFixed(2)}" height="${S}" fill="url(#rd${u}${n})"/>`).join('');
    };
    const brushed = (S) => {
      const r = rand(17), out = [];
      for (let y = 0; y < S; y += S / 380) out.push(`<rect y="${y.toFixed(1)}" width="${S}" height="${(S / 760).toFixed(2)}" fill="${r() > 0.45 ? '#ffffff' : DEEP}" opacity="${(0.04 + r() * 0.14).toFixed(3)}"/>`);
      return out.join('');
    };
    return [
      // the owner's pick (11 Dec 2026); a 16 px tab has no room for the ribs, so the tab icon is the frosted glass alone
      { ...lightish('s-frost-reeded', 'Frosted, reeded', 'Frosted glass with fine vertical ribs, like fluted glass.', (S, u) => frost(S, u) + reeds(S, u)), tabGround: frost },
      // subtler (11 Dec 2026, the owner: the reeded background "is doing way too much, it needs to be more subtle")
      { ...lightish('s-reeded-whisper', 'Reeded, faint', 'The ribs barely there: you see them only up close.', (S, u) => frost(S, u) + reeds(S, u, 0.22, 44)), tabGround: frost },
      { ...lightish('s-reeded-soft', 'Reeded, soft', 'Finer, softer ribs that read as texture, not stripes.', (S, u) => frost(S, u) + reeds(S, u, 0.35, 40)), tabGround: frost },
      { ...lightish('s-reeded-light', 'Reeded, light', 'Half the first version\u2019s strength, the ribs still clearly glass.', (S, u) => frost(S, u) + reeds(S, u, 0.5, 36)), tabGround: frost },
      lightish('s-frost-brushed', 'Frosted, brushed', 'Frosted glass with fine horizontal brushed lines.', (S, u) => frost(S, u) + brushed(S)),
      lightish('s-frost-threads', 'Frosted, threads', 'Frosted glass with the website\u2019s wave as fine silver threads.', (S, u) => frost(S, u) + `<g opacity="0.95">${silverWave(S, 0.0032, 2.8)}</g>`),
    ];
  })(),
  lightish('s-ripple', 'Ripples', 'Fine silver rings spreading out from the check, on a pearl ground.', (S, u) => {
    const rings = [];
    for (let i = 1; i <= 14; i++) rings.push(`<circle cx="${S * 0.5}" cy="${S * 0.5}" r="${(S * 0.055 * i).toFixed(1)}" fill="none" stroke="${DEEP}" stroke-width="${(S * 0.003).toFixed(2)}" opacity="${(0.8 - i * 0.04).toFixed(2)}"/>`);
    return `<defs><radialGradient id="rp${u}" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stop-color="#ffffff"/><stop offset="0.6" stop-color="${SILVER_L}"/><stop offset="1" stop-color="${SILVER}"/></radialGradient></defs>
      <rect width="${S}" height="${S}" fill="url(#rp${u})"/>${rings.join('')}`;
  }),
);
let uid = 0;
const icon = (v, S = 1024, share = 0.56) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">${v.ground(S, uid++)}${check(S, share, v.fg, v.lift)}</svg>`;
// The tab icon: a rounded square (a tab does not round it), the check larger, as there is no room to spare
const favicon = (v) => {
  const S = 1024, u = uid++;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}"><clipPath id="c${u}"><rect width="${S}" height="${S}" rx="230"/></clipPath><g clip-path="url(#c${u})">${(v.tabGround ?? v.ground)(S, u)}</g>${check(S, 0.7, v.fg, v.lift)}</svg>`;
};

const shot = async (svg, n, file) => {
  await page.setViewport({ width: n, height: n, deviceScaleFactor: 1 });
  await page.setContent(`<style>*{margin:0}html,body{background:transparent}img{display:block;width:${n}px;height:${n}px}</style><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`);
  await page.waitForFunction(() => document.images[0].complete);
  const png = await page.screenshot({ omitBackground: true, type: 'png' });
  if (file) writeFileSync(file, png);
  return png;
};
const ico = (pngs) => {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let off = head.length;
  pngs.forEach(([n, png], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(n, e); head.writeUInt8(n, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(png.length, e + 8); head.writeUInt32LE(off, e + 12); off += png.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p[1])]);
};

for (const v of VERSIONS) {
  const dir = `${OUT}${v.id}/`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}icon.svg`, icon(v));
  writeFileSync(`${dir}favicon.svg`, favicon(v));
  await shot(icon(v), 1024, `${dir}app-icon-1024.png`);
  await shot(icon(v, 512), 512, `${dir}icon-512.png`);
  await shot(icon(v, 180), 180, `${dir}apple-touch-icon-180.png`);
  writeFileSync(`${dir}favicon.ico`, ico([[16, await shot(favicon(v), 16)], [32, await shot(favicon(v), 32)]]));
}

// ---- the comparison sheet ----
const uri = (s) => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const current = `data:image/png;base64,${readFileSync(R('public/media/tyll-icon-512.png')).toString('base64')}`;
const currentTab = uri(readFileSync(R('public/favicon.svg'), 'utf8'));
const rows = [
  { name: 'Today', note: 'A blurred silver picture, its own rounded corners and rim baked in (the phone rounds it again), and a different icon in the browser tab.', app: current, tab: currentTab },
  ...VERSIONS.filter((v) => ['k-silver', 'k2-gloss', 'k3-high-gloss'].includes(v.id)).map((v) => ({ ...v, app: uri(icon(v)), tab: uri(favicon(v)) })),
];
const other = ['#2f6fd6', '#e8e8ea', '#34a853', '#1c1c1e', '#f2a33a', '#ffffff'];
// the check, large, to judge the ground
const html = `<!doctype html><meta charset="utf-8"><style>${fontsCss()}
*{box-sizing:border-box;margin:0}
body{width:1760px;padding:56px 64px;font:15px/1.45 'Source Sans 3',sans-serif;color:${INK};background:#fff}
h1{font:400 32px/1.2 'Newsreader',serif}
.sub{color:#5d636c;margin:8px 0 30px;max-width:1050px}
.head,.row{display:grid;grid-template-columns:250px 210px 330px 330px 200px 1fr;gap:22px;align-items:center}
.head{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#8a9099;padding-bottom:12px;border-bottom:1px solid #dcdfe3}
.row{padding:24px 0;border-bottom:1px solid #e6e8eb}
.name{font:400 21px/1.2 'Newsreader',serif}.note{color:#4d535b;font-size:13.5px;margin-top:6px}
.big{width:180px;height:180px;border-radius:40px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.18),0 10px 30px -14px rgba(0,0,0,.35)}
.big img{width:100%;height:100%;display:block}
.home{border-radius:22px;padding:22px 20px;display:grid;grid-template-columns:repeat(4,56px);gap:18px 22px;justify-content:center}
.home.light{background:linear-gradient(160deg,#dfe7f1,#f4f1ea)}.home.dark{background:linear-gradient(160deg,#1d2433,#0b0d12)}
.home i,.home .me{width:56px;height:56px;border-radius:13px;display:block;overflow:hidden}
.home .me img{width:100%;height:100%;display:block}
.px{display:flex;gap:12px;align-items:flex-end}
.px figure{text-align:center;color:#8a9099;font-size:11px}
.px canvas{display:block;width:58px;height:58px;image-rendering:pixelated;border-radius:13px;margin-bottom:5px}
.tab{background:#dee1e6;border-radius:10px;padding:8px 8px 0}
.tab div{background:#fff;border-radius:8px 8px 0 0;height:34px;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:12.5px;width:200px}
.tab img{width:16px;height:16px}
</style>
<h1>The Tyll icon: silver, glossier</h1>
<p class="sub">The check is untouched. Fixed: a full square the phone rounds itself, clean vectors, the site’s own colours, the check centred by eye, and one icon for the home screen, the browser tab and the demo. Small sizes are real pixels, enlarged.</p>
<div class="head"><div></div><div>Icon</div><div>Light home screen</div><div>Dark home screen</div><div>Browser tab</div><div>60 · 40 · 29 px</div></div>
${rows.map((r) => `<div class="row"><div><div class="name">${r.name}</div><div class="note">${r.note}</div></div>
<div class="big"><img src="${r.app}"></div>
${['light', 'dark'].map((m) => `<div class="home ${m}">${other.slice(0, 5).map((c) => `<i style="background:${c}"></i>`).join('')}<span class="me"><img src="${r.app}"></span>${other.slice(1, 3).map((c) => `<i style="background:${c}"></i>`).join('')}</div>`).join('')}
<div class="tab"><div><img src="${r.tab}">Tyll | Purchasing</div></div>
<div class="px">${[60, 40, 29].map((n) => `<figure><canvas data-src="${r.app}" data-n="${n}"></canvas>${n} px</figure>`).join('')}</div></div>`).join('')}
<script>
window.done = Promise.all([...document.querySelectorAll('canvas')].map((c) => new Promise((ok) => {
  const n = +c.dataset.n, img = new Image();
  img.onload = () => { c.width = n; c.height = n; const x = c.getContext('2d'); x.drawImage(img, 0, 0, n, n); ok(); };
  img.src = c.dataset.src;
})));
</script>`;
await page.setViewport({ width: 1760, height: 900, deviceScaleFactor: 2 });
await page.setContent(html);
await page.evaluate(() => Promise.all([window.done, document.fonts.ready]));
await page.screenshot({ path: `${OUT}compare.png`, fullPage: true });
await browser.close();
console.log('mass', mass, '\nwrote', OUT);
