// Tyll business card, 85 x 55 mm (the standard European size), front and back.
//
//   PATH="$HOME/.local/share/node-lts/bin:$PATH" node scripts/print/card.mjs
//
// Front (17 Nov 2026, the owner's pick of three: the night card, not the hotel photograph): night ground, the site's
// silver wave across it, the logo stacked, the check above the word, in white. Back: white, the person's name, role
// and contact lines with line icons, a fine vertical rule, the booking QR code with "BOOK A CALL", and a faint silver
// wave along the foot. Details come from the owner's own mockup; change PERSON below for each person.
//
// Writes to print/business-card/:
//   tyll_business_card_print_ready.pdf   2 pages (front, back), 91 x 61 mm = 85 x 55 mm plus 3 mm bleed, Trim set
//   exact/tyll_business_card_85x55.pdf   the same, page exactly 85 x 55 mm, for upload checks that reject bleed
//   previews and guide sheets for each side
import { join } from 'node:path';
import { SHORT, LONG, WORDMARK } from '../../src/config/mark.ts';
import { ROOT, C, mix, fontsCss, wave, qrTile, openKit, render } from './lib.mjs';

const PERSON = {
  name: 'Besher Asfari',
  role: 'Business Development, Europe',
  phone: '+49 1522 1822008',
  email: 'info@tyll.ai',
  web: 'tyll.ai',
};
// The booking calendar, the same address as `calendly` in src/config/site.ts
const QR_URL = 'https://calendly.com/besher-asfari-code/new-meeting';

const TRIM_W = 85;
const TRIM_H = 55;
const BLEED = 3;
const W = TRIM_W + 2 * BLEED;
const H = TRIM_H + 2 * BLEED;
const SAFE = { x0: 4, x1: TRIM_W - 4, y0: 4, y1: TRIM_H - 4 };

const kit = await openKit();
const { page, width } = kit;

// Measure the check and the word so the logo can be stacked
await page.setContent(`<svg xmlns="http://www.w3.org/2000/svg"><g id="c"><path d="${SHORT}"/><path d="${LONG}"/></g><g id="w">${WORDMARK.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`);
const bb = await page.evaluate(() => Object.fromEntries(['c', 'w'].map((id) => { const b = document.getElementById(id).getBBox(); return [id, { x: b.x, y: b.y, w: b.width, h: b.height }]; })));
const stacked = (cx, cy, ww, fill, id) => {
  const s = ww / bb.w.w;
  const checkW = bb.c.w * s * 0.62;
  const sc = checkW / bb.c.w;
  const gap = 4.2;
  const total = bb.c.h * sc + gap + bb.w.h * s;
  const top = cy - total / 2;
  return `<g id="${id}" data-safe="" fill="${fill}">
  <g transform="translate(${(cx - checkW / 2 - bb.c.x * sc).toFixed(3)} ${(top - bb.c.y * sc).toFixed(3)}) scale(${sc.toFixed(5)})"><path d="${SHORT}"/><path d="${LONG}"/></g>
  <g transform="translate(${(cx - ww / 2 - bb.w.x * s).toFixed(3)} ${(top + bb.c.h * sc + gap - bb.w.y * s).toFixed(3)}) scale(${s.toFixed(5)})">${WORDMARK.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
};

// ---- Front: night, the silver wave, the logo ----
const NIGHT = mix(C.night1, C.night0, 0.5);
const fw = wave({ id: 'fw', ground: NIGHT, s: 0.075, sy: 0.05, tx: -6, ty: 44 - 668 * 0.05, stroke: 0.12, strength: 1.3 });
const front = (b) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${TRIM_W + 2 * b}mm" height="${TRIM_H + 2 * b}mm" viewBox="${BLEED - b} ${BLEED - b} ${TRIM_W + 2 * b} ${TRIM_H + 2 * b}">
<title>Tyll business card, front</title>
<defs><style>${fontsCss()}</style>${fw.defs}</defs>
<rect x="0" y="0" width="${W}" height="${H}" fill="${NIGHT}"/>
<g transform="translate(${BLEED} ${BLEED})">
${fw.body}
${stacked(TRIM_W / 2, TRIM_H / 2 - 1, 24, C.white, 'f-logo')}
</g>
</svg>
`;

// ---- Back: white, name, role, contacts, QR ----
const X = 8;
const icon = {
  phone: 'M2.2 0.9h1.5l0.8 1.9-1 0.7a5 5 0 0 0 2.5 2.5l0.7-1 1.9 0.8v1.5a0.9 0.9 0 0 1-1 0.9A7.4 7.4 0 0 1 1.3 1.9a0.9 0.9 0 0 1 0.9-1z',
  mail: 'M0.8 1.6h7.4v5.8H0.8z M0.8 1.9l3.7 2.9 3.7-2.9',
  web: 'M4.5 0.8a3.7 3.7 0 1 0 0 7.4a3.7 3.7 0 1 0 0-7.4z M0.8 4.5h7.4 M4.5 0.8c-1.4 1.8-1.4 5.6 0 7.4 M4.5 0.8c1.4 1.8 1.4 5.6 0 7.4',
};
const lines = [
  ['phone', PERSON.phone],
  ['mail', PERSON.email],
  ['web', PERSON.web],
];
const bw = wave({ id: 'bw', ground: C.white, s: 0.075, sy: 0.045, tx: -6, ty: 52 - 668 * 0.045, stroke: 0.1, light: true, strength: 0.9 });
const RULE_X = 58;
const QR_SIDE = 18;
const QR_X = RULE_X + (TRIM_W - RULE_X - QR_SIDE) / 2;
const QR_Y = 12.5;
const back = (b) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${TRIM_W + 2 * b}mm" height="${TRIM_H + 2 * b}mm" viewBox="${BLEED - b} ${BLEED - b} ${TRIM_W + 2 * b} ${TRIM_H + 2 * b}">
<title>Tyll business card, back</title>
<defs><style>${fontsCss()}</style>${bw.defs}</defs>
<rect x="0" y="0" width="${W}" height="${H}" fill="${C.white}"/>
<g transform="translate(${BLEED} ${BLEED})">
${bw.body}
<text id="b-name" data-safe="" class="sans-b" font-size="4.1" fill="${C.ink}" x="${X}" y="19">${PERSON.name}</text>
<text id="b-role" data-safe="" class="sans" font-size="2.45" fill="${C.grey}" x="${X}" y="23.4">${PERSON.role}</text>
<g id="b-contact" data-safe="">
${lines.map(([k, t], i) => {
  const y = 31 + i * 4.7;
  return `<g transform="translate(${X} ${y - 2.75}) scale(0.36)" fill="none" stroke="${C.grey}" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path d="${icon[k]}"/></g>
<text class="sans" font-size="2.55" fill="${C.ink}" x="${X + 4.6}" y="${y}">${t}</text>`;
}).join('\n')}
</g>
<line x1="${RULE_X}" x2="${RULE_X}" y1="11" y2="41" stroke="${C.sand600}" stroke-width="0.15"/>
${qrTile({ url: QR_URL, x: QR_X, y: QR_Y, side: QR_SIDE, r: 0.6, id: 'b-qr' })}
<text id="b-book" data-safe="" class="sans-b" font-size="1.85" letter-spacing="0.32" fill="${C.grey}" x="${QR_X + QR_SIDE / 2}" y="${QR_Y + QR_SIDE + 4}" text-anchor="middle">BOOK A CALL</text>
</g>
</svg>
`;
void width;

const okBleed = await render({
  kit,
  outDir: join(ROOT, 'print', 'business-card'),
  pages: [
    { name: 'card_front', svg: front(BLEED) },
    { name: 'card_back', svg: back(BLEED) },
  ],
  w: W,
  h: H,
  bleed: BLEED,
  safe: SAFE,
  pxPerMm: 24,
  pdf: 'tyll_business_card_print_ready.pdf',
});
const okExact = await render({
  kit,
  outDir: join(ROOT, 'print', 'business-card', 'exact'),
  pages: [
    { name: 'card_front_exact', svg: front(0) },
    { name: 'card_back_exact', svg: back(0) },
  ],
  w: TRIM_W,
  h: TRIM_H,
  bleed: 0,
  safe: SAFE,
  pxPerMm: 24,
  pdf: 'tyll_business_card_85x55.pdf',
});
await kit.browser.close();
console.log('Wrote print/business-card: tyll_business_card_print_ready.pdf (91 x 61 mm, bleed) and exact/tyll_business_card_85x55.pdf');
process.exit(okBleed && okExact ? 0 : 1);
