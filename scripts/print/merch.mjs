// Tyll merchandise: a T-shirt (front and back) and a cap, minimal, in the brand's black, white and silver.
//
//   PATH="$HOME/.local/share/node-lts/bin:$PATH" node scripts/print/merch.mjs
//
// T-shirt, black: the full logo small on the left chest (90 mm wide, white); on the back, under the collar, the
// check alone, then the approved print headline "Hotels lose money every night." in white and "Tyll shows them
// where." in silver, then tyll.ai (280 mm wide). A white shirt takes the same art in black.
// Cap, black: the check alone embroidered in white on the front (55 mm wide), "tyll.ai" small on the back strap.
//
// Writes to print/merch/: the artwork for each print or embroidery position at its real size, as SVG (vector),
// PDF and transparent PNG at 300 dpi, in white (for dark garments) and black (for light ones); and mockups.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { SHORT, LONG, WORDMARK } from '../../src/config/mark.ts';
import { ROOT, C, fontsCss, openKit } from './lib.mjs';

const sharp = createRequire(join(ROOT, 'package.json'))('sharp');
const OUT = join(ROOT, 'print', 'merch');
mkdirSync(OUT, { recursive: true });
const kit = await openKit();
const { page, width } = kit;
const MM = 96 / 25.4;

// Measure the check and the word
await page.setContent(`<svg xmlns="http://www.w3.org/2000/svg"><g id="c"><path d="${SHORT}"/><path d="${LONG}"/></g><g id="w">${WORDMARK.map((d) => `<path d="${d}"/>`).join('')}</g><g id="a"><path d="${SHORT}"/><path d="${LONG}"/>${WORDMARK.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`);
const bb = await page.evaluate(() => Object.fromEntries(['c', 'w', 'a'].map((id) => { const b = document.getElementById(id).getBBox(); return [id, { x: b.x, y: b.y, w: b.width, h: b.height }]; })));

const ALL = [SHORT, LONG, ...WORDMARK].map((d) => `<path d="${d}"/>`).join('');
const CHECK = `<path d="${SHORT}"/><path d="${LONG}"/>`;
/** The full logo, w mm wide, its top left at (x, y) */
const logoAt = (x, y, w, fill) => { const s = w / bb.a.w; return `<g fill="${fill}" transform="translate(${x - bb.a.x * s} ${y - bb.a.y * s}) scale(${s})">${ALL}</g>`; };
const logoH = (w) => (bb.a.h * w) / bb.a.w;
/** The check alone, w mm wide, centred at cx, its top at y */
const checkAt = (cx, y, w, fill) => { const s = w / bb.c.w; return `<g fill="${fill}" transform="translate(${cx - w / 2 - bb.c.x * s} ${y - bb.c.y * s}) scale(${s})">${CHECK}</g>`; };
const checkH = (w) => (bb.c.h * w) / bb.c.w;

const slogan = (lines, ink, second) => {
  const w = 240;
  const cw = 18;
  const longest = Math.max(...lines.map((t) => width(t, 'serif-r', 1)));
  const fs = Math.min(40, (w * 0.98) / longest);
  const lh = fs * 1.12;
  const y0 = checkH(cw) + 16 + fs * 0.74;
  const yEnd = y0 + lh * (lines.length - 1);
  const yUrl = yEnd + fs * 0.62 + 16;
  const body =
    checkAt(w / 2, 0, cw, ink) +
    `<text class="serif-r" font-size="${fs.toFixed(2)}" text-anchor="middle">${lines.map((t, i) => `<tspan x="${w / 2}" y="${(y0 + i * lh).toFixed(2)}" fill="${i === lines.length - 1 ? second : ink}">${t}</tspan>`).join('')}</text>` +
    `<line x1="${w / 2 - 9}" x2="${w / 2 + 9}" y1="${(yEnd + fs * 0.42 + 4).toFixed(2)}" y2="${(yEnd + fs * 0.42 + 4).toFixed(2)}" stroke="${second}" stroke-width="0.5"/>` +
    `<text class="sans-b" font-size="5.4" letter-spacing="2.1" fill="${ink}" text-anchor="middle" x="${w / 2}" y="${yUrl.toFixed(2)}">TYLL.AI</text>`;
  return { w, h: yUrl + 1, body };
};

// ---- The artwork, each at its real size in mm ----
const ART = {
  'tee-chest': (ink) => {
    const w = 90;
    return { w, h: logoH(w), body: logoAt(0, 0, w, ink) };
  },
  'tee-back': (ink, second) => {
    const w = 280;
    const cw = 44;
    const head = ['Hotels lose money', 'every night.'];
    const fs = (w * 0.99) / width(head[0], 'serif-r', 1);
    const lh = fs * 1.08;
    const y1 = checkH(cw) + 34 + fs * 0.74;
    const y3 = y1 + lh * 2 + 8;
    const y4 = y3 + 30;
    const body =
      checkAt(w / 2, 0, cw, ink) +
      `<text class="serif-r" font-size="${fs.toFixed(2)}" fill="${ink}" text-anchor="middle">${head.map((t, i) => `<tspan x="${w / 2}" y="${(y1 + i * lh).toFixed(2)}">${t}</tspan>`).join('')}</text>` +
      `<text class="serif-r" font-size="${(fs * 0.62).toFixed(2)}" fill="${second}" text-anchor="middle" x="${w / 2}" y="${y3.toFixed(2)}">Tyll shows them where.</text>` +
      `<text class="sans-b" font-size="9" letter-spacing="2.4" fill="${ink}" text-anchor="middle" x="${w / 2}" y="${y4.toFixed(2)}">TYLL.AI</text>`;
    return { w, h: y4 + 2, body };
  },
  // Bolder back, 1: the check as the hero, 300 mm wide, then the website under it
  'tee-back-icon': (ink, second) => {
    const w = 300;
    const cw = 230;
    const ch = checkH(cw);
    return {
      w,
      h: ch + 58,
      body: checkAt(w / 2, 0, cw, ink) + `<text class="sans-b" font-size="17" letter-spacing="7" fill="${ink}" text-anchor="middle" x="${w / 2}" y="${(ch + 52).toFixed(2)}">TYLL.AI</text>`,
    };
  },
  // Bolder back, 2: the headline large and heavy in capitals, left aligned, the logo and the answer under it
  'tee-back-bold': (ink, second) => {
    const w = 300;
    const lines = ['HOTELS LOSE', 'MONEY EVERY', 'NIGHT.'];
    const fs = (w * 0.995) / Math.max(...lines.map((t) => width(t, 'sans-b', 1)));
    const lh = fs * 0.98;
    const y0 = fs * 0.72;
    const yA = y0 + lh * (lines.length - 1) + 40;
    const lw = 92;
    const body =
      `<text class="sans-b" font-size="${fs.toFixed(2)}" fill="${ink}">${lines.map((t, i) => `<tspan x="0" y="${(y0 + i * lh).toFixed(2)}">${t}</tspan>`).join('')}</text>` +
      `<text class="serif-r" font-size="24" fill="${second}" x="0" y="${yA.toFixed(2)}">Tyll shows them where.</text>` +
      logoAt(0, yA + 26, lw, ink);
    return { w, h: yA + 26 + logoH(lw) + 1, body };
  },
  // Everyday shirt (21 Nov 2026, the owner: "a small logo on the chest with Tyll under it, something on the back but
  // nothing too much, professional, something we can wear outside the house"): the logo stacked, the check above
  // the word, 60 mm wide on the left chest
  'tee-chest-stacked': (ink) => {
    const ww = 46; // the word
    const s = ww / bb.w.w;
    const cwid = ww * 0.62;
    const sc = cwid / bb.c.w;
    const gap = 6;
    const w = 60;
    const top = 0;
    const body =
      `<g fill="${ink}">` +
      `<g transform="translate(${w / 2 - cwid / 2 - bb.c.x * sc} ${top - bb.c.y * sc}) scale(${sc})">${CHECK}</g>` +
      `<g transform="translate(${w / 2 - ww / 2 - bb.w.x * s} ${top + bb.c.h * sc + gap - bb.w.y * s}) scale(${s})">${WORDMARK.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
    return { w, h: bb.c.h * sc + gap + bb.w.h * s, body };
  },
  // and only the website, small, under the back of the collar
  'tee-nape': (ink) => {
    const w = 56;
    return { w, h: 5, body: `<text class="sans-b" font-size="5" letter-spacing="1.6" fill="${ink}" text-anchor="middle" x="${w / 2}" y="4.6">TYLL.AI</text>` };
  },
  // Slogan backs (21 Nov 2026, the owner: "something on the back, a catchy nice slogan, placed on the back and made
  // stylish"): the slogan in the headline serif, centred, its last line in silver, a small check above and TYLL.AI
  // in spaced capitals below; 200 mm wide, about 8 cm under the collar. Four slogans in one layout to choose from.
  'tee-slogan-connected': (ink, second) => slogan(['One hotel.', 'Many systems.', 'Finally connected.'], ink, second),
  'tee-slogan-checked': (ink, second) => slogan(['Every night,', 'checked.'], ink, second),
  'tee-slogan-answer': (ink, second) => slogan(['One hotel.', 'One clear answer.'], ink, second),
  'tee-slogan-lastnight': (ink, second) => slogan(['Know what you lost', 'last night.'], ink, second),
  // "Finally connected", made for a shirt (21 Nov 2026): two layouts that give the slogan a hierarchy
  // A: the type layout. "ONE HOTEL · MANY SYSTEMS" small and spaced, then "Finally connected." large in the serif
  'tee-connected-type': (ink, second) => {
    const w = 250;
    const kicker = 'ONE HOTEL  ·  MANY SYSTEMS';
    const kfs = 8.2;
    const lines = ['Finally', 'connected.'];
    const fs = Math.min(64, (w * 0.98) / Math.max(...lines.map((t) => width(t, 'serif-r', 1))));
    const lh = fs * 0.98;
    const yK = kfs;
    const y0 = yK + 14 + fs * 0.74;
    const yEnd = y0 + lh;
    const yR = yEnd + fs * 0.3 + 10;
    const yU = yR + 15;
    const body =
      `<text class="sans-b" font-size="${kfs}" letter-spacing="${(kfs * 0.42).toFixed(2)}" fill="${second}" text-anchor="middle" x="${w / 2}" y="${yK}">${kicker}</text>` +
      `<text class="serif-r" font-size="${fs.toFixed(2)}" fill="${ink}" text-anchor="middle">${lines.map((t, i) => `<tspan x="${w / 2}" y="${(y0 + i * lh).toFixed(2)}">${t}</tspan>`).join('')}</text>` +
      `<line x1="${w / 2 - 12}" x2="${w / 2 + 12}" y1="${yR.toFixed(2)}" y2="${yR.toFixed(2)}" stroke="${second}" stroke-width="0.7"/>` +
      checkAt(w / 2 - 22, yU - 7.2, 9, ink) +
      `<text class="sans-b" font-size="6" letter-spacing="2.4" fill="${ink}" x="${w / 2 - 12}" y="${yU.toFixed(2)}">TYLL.AI</text>`;
    return { w, h: yU + 1, body };
  },
  // B: the connected layout. Three lines left-aligned, joined by a thin line with a node at each, the last node
  // filled: the systems join up as you read down
  'tee-connected-nodes': (ink, second) => {
    const lines = ['One hotel.', 'Many systems.', 'Finally connected.'];
    const fs = 30;
    const lh = fs * 1.45;
    const tx = 22;
    const w = tx + width(lines[2], 'serif-r', fs) + 2;
    const y0 = fs * 0.74;
    const node = (i, filled) => {
      const cy = y0 + i * lh - fs * 0.3;
      return filled ? `<circle cx="7" cy="${cy.toFixed(2)}" r="4.2" fill="${ink}"/>` : `<circle cx="7" cy="${cy.toFixed(2)}" r="3.4" fill="none" stroke="${second}" stroke-width="1.1"/>`;
    };
    const yLast = y0 + 2 * lh;
    const yU = yLast + 30;
    const body =
      `<line x1="7" x2="7" y1="${(y0 - fs * 0.3).toFixed(2)}" y2="${(yLast - fs * 0.3).toFixed(2)}" stroke="${second}" stroke-width="1.1"/>` +
      node(0, false) + node(1, false) + node(2, true) +
      `<text class="serif-r" font-size="${fs}">${lines.map((t, i) => `<tspan x="${tx}" y="${(y0 + i * lh).toFixed(2)}" fill="${i === 2 ? ink : second}">${t}</tspan>`).join('')}</text>` +
      checkAt(tx + 4.5, yU - 7.2, 9, ink) +
      `<text class="sans-b" font-size="6" letter-spacing="2.4" fill="${ink}" x="${tx + 14}" y="${yU.toFixed(2)}">TYLL.AI</text>`;
    return { w, h: yU + 1, body };
  },
  // B centred (21 Nov 2026, the owner liked B's idea but not its off-centre block): the three lines centred, joined
  // by a short vertical line between each, an open dot between the first two and a filled one before the last,
  // which is larger and white
  'tee-connected-centred': (ink, second) => {
    const lines = ['One hotel.', 'Many systems.', 'Finally connected.'];
    const fs1 = 26;
    const fs3 = 34;
    const w = Math.max(width(lines[2], 'serif-r', fs3), width(lines[1], 'serif-r', fs1)) + 6;
    const cx = w / 2;
    const seg = 15;
    const b1 = fs1 * 0.74;
    const c1 = b1 + 5;
    const b2 = c1 + seg + 5 + fs1 * 0.7;
    const c2 = b2 + fs1 * 0.24 + 4;
    const b3 = c2 + seg + 5 + fs3 * 0.7;
    const yU = b3 + fs3 * 0.24 + 20;
    const joint = (top, filled) =>
      `<line x1="${cx}" x2="${cx}" y1="${top.toFixed(2)}" y2="${(top + seg).toFixed(2)}" stroke="${second}" stroke-width="0.9"/>` +
      (filled
        ? `<circle cx="${cx}" cy="${(top + seg / 2).toFixed(2)}" r="2.9" fill="${ink}"/>`
        : `<circle cx="${cx}" cy="${(top + seg / 2).toFixed(2)}" r="2.5" fill="${'#000'}" fill-opacity="0" stroke="${second}" stroke-width="0.9"/>`);
    const uw = width('TYLL.AI', 'sans-b', 6, 2.4) + 13;
    const body =
      `<text class="serif-r" font-size="${fs1}" fill="${second}" text-anchor="middle" x="${cx}" y="${b1.toFixed(2)}">${lines[0]}</text>` +
      joint(c1, false) +
      `<text class="serif-r" font-size="${fs1}" fill="${second}" text-anchor="middle" x="${cx}" y="${b2.toFixed(2)}">${lines[1]}</text>` +
      joint(c2, true) +
      `<text class="serif-r" font-size="${fs3}" fill="${ink}" text-anchor="middle" x="${cx}" y="${b3.toFixed(2)}">${lines[2]}</text>` +
      checkAt(cx - uw / 2 + 4.5, yU - 7.2, 9, ink) +
      `<text class="sans-b" font-size="6" letter-spacing="2.4" fill="${ink}" x="${(cx - uw / 2 + 13).toFixed(2)}" y="${yU.toFixed(2)}">TYLL.AI</text>`;
    return { w, h: yU + 1, body };
  },
  // Hat (21 Nov 2026, to match the shirt): the stacked logo on the front, 42 mm wide, embroidered; on the back,
  // "Finally connected." in the serif with a dot either side, 70 mm wide
  'hat-front': (ink) => {
    const ww = 32;
    const s = ww / bb.w.w;
    const cwid = ww * 0.62;
    const sc = cwid / bb.c.w;
    const gap = 4.2;
    const w = 42;
    const body =
      `<g fill="${ink}">` +
      `<g transform="translate(${w / 2 - cwid / 2 - bb.c.x * sc} ${-bb.c.y * sc}) scale(${sc})">${CHECK}</g>` +
      `<g transform="translate(${w / 2 - ww / 2 - bb.w.x * s} ${bb.c.h * sc + gap - bb.w.y * s}) scale(${s})">${WORDMARK.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
    return { w, h: bb.c.h * sc + gap + bb.w.h * s, body };
  },
  'hat-back': (ink) => {
    // "Finally connected." alone (the dots either side were removed at the owner's request, 21 Nov 2026)
    const t = 'Finally connected.';
    const fs = 8.4;
    const w = width(t, 'serif-r', fs) + 2;
    return { w, h: fs * 0.95, body: `<text class="serif-r" font-size="${fs}" fill="${ink}" text-anchor="middle" x="${w / 2}" y="${(fs * 0.74).toFixed(2)}">${t}</text>` };
  },
  'cap-front': (ink) => {
    const w = 55;
    return { w, h: checkH(w), body: checkAt(w / 2, 0, w, ink) };
  },
  'cap-back': (ink) => {
    const w = 34;
    return { w, h: 6, body: `<text class="sans-b" font-size="5.2" letter-spacing="0.9" fill="${ink}" text-anchor="middle" x="${w / 2}" y="5">TYLL.AI</text>` };
  },
};
const COLOURWAYS = { white: [C.white, C.silver], black: [C.ink, C.grey], silver: [C.silver, C.silverDeep] };
const SILVER_TOO = ['tee-chest-stacked', 'tee-nape'];
const svgOf = (name, way) => {
  const [ink, second] = COLOURWAYS[way];
  const a = ART[name](ink, second);
  return { ...a, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${a.w}mm" height="${a.h.toFixed(2)}mm" viewBox="0 0 ${a.w} ${a.h.toFixed(2)}"><defs><style>${fontsCss()}</style></defs>${a.body}</svg>` };
};

const files = [];
for (const name of Object.keys(ART)) {
  for (const way of Object.keys(COLOURWAYS)) {
    if (way === 'silver' && !SILVER_TOO.includes(name)) continue;
    const { w, h, svg } = svgOf(name, way);
    const base = join(OUT, `${name}_${way}`);
    writeFileSync(`${base}.svg`, svg);
    const html = `<!doctype html><style>@page{size:${w}mm ${h}mm;margin:0}html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`;
    // PNG, transparent, 300 dpi at real size
    const dpr = 300 / 96;
    await page.setViewport({ width: Math.ceil(w * MM), height: Math.ceil(h * MM), deviceScaleFactor: dpr });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: w * MM, height: h * MM } });
    await sharp(png).withMetadata({ density: 300 }).png().toFile(`${base}.png`);
    await page.pdf({ path: `${base}.pdf`, width: `${w}mm`, height: `${h.toFixed(2)}mm`, printBackground: false, omitBackground: true });
    files.push(`${name}_${way}`);
  }
}

// ---- Mockups ----
const tee = (fill, back) => `M235 40 Q300 ${back ? 58 : 92} 365 40 L470 68 L562 192 L506 250 L451 212 L449 682 L151 682 L149 212 L94 250 L38 192 L130 68 Z`;
const teeShape = (fill, back) => `
<path d="${tee(fill, back)}" fill="${fill}"/>
<path d="${tee(fill, back)}" fill="url(#shade)"/>
<path d="M235 40 Q300 ${back ? 58 : 92} 365 40" fill="none" stroke="${fill === C.ink ? '#2a2e36' : '#d5d8dc'}" stroke-width="9" stroke-linecap="round"/>
<path d="M149 212 L151 682 M451 212 L449 682" stroke="${fill === C.ink ? '#00000055' : '#00000014'}" stroke-width="2"/>`;
// 1 unit = 1.75 mm on the shirt (300 units across the body, about 52 cm)
const U = 1 / 1.75;
const placeArt = (name, way, cx, top) => {
  const { w, h, body } = svgOf(name, way);
  return `<g transform="translate(${cx - (w * U) / 2} ${top}) scale(${U})">${body}</g>`;
};
const capShape = (fill) => {
  const line = fill === C.ink ? '#2c3038' : '#d2d5da';
  const crown = 'M140 300 C140 160 210 112 300 112 C390 112 460 160 460 300 Z';
  return `
<defs><clipPath id="crown"><path d="${crown}"/></clipPath></defs>
<path d="M128 296 C190 270 410 270 472 296 C440 372 160 372 128 296 Z" fill="${fill}"/>
<path d="M128 296 C190 270 410 270 472 296 C440 372 160 372 128 296 Z" fill="#000" fill-opacity="0.22"/>
<path d="${crown}" fill="${fill}"/>
<path d="${crown}" fill="url(#shade)"/>
<g clip-path="url(#crown)" fill="none" stroke="${line}" stroke-width="2">
 <path d="M300 112 L300 300"/><path d="M228 124 C182 178 172 246 176 300"/><path d="M372 124 C418 178 428 246 424 300"/>
</g>
<path d="M140 300 C200 318 400 318 460 300" fill="none" stroke="${line}" stroke-width="3"/>
<circle cx="300" cy="113" r="7" fill="${fill}" stroke="${line}" stroke-width="2"/>`;
};
// cap: front panel about 120 mm high over 170 units, 1 unit = 0.7 mm
const UC = 1 / 0.7;
const placeCap = (way) => {
  const { w, body } = svgOf('cap-front', way);
  return `<g transform="translate(${300 - (w * UC) / 2} 180) scale(${UC})">${body}</g>`;
};
const scene = (inner, label) => `<div class="cell"><svg viewBox="0 0 600 720" width="560"><defs><linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.07"/><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.18"/></linearGradient></defs>${inner}</svg><p>${label}</p></div>`;
const sheet = (cells) => `<!doctype html><style>${fontsCss()}
html,body{margin:0}
.s{width:2400px;height:1040px;background:radial-gradient(120% 100% at 40% 20%,#f1f2f4,#d3d6da);display:flex;justify-content:space-around;align-items:center;font:500 28px/1.3 -apple-system,sans-serif;color:#3b3f45}
.cell{display:flex;flex-direction:column;align-items:center;gap:30px}
p{margin:0}
</style><div class="s">${cells}</div>`;

const shots = {
  'tee-mockup-black': sheet(
    scene(teeShape(C.ink) + placeArt('tee-chest', 'white', 352, 150), 'Front: logo on the left chest') +
      scene(teeShape(C.ink, true) + placeArt('tee-back', 'white', 300, 110), 'Back: the check and the headline') +
      scene(capShape(C.ink) + placeCap('white'), 'Cap: the check, embroidered'),
  ),
  'tee-mockup-white': sheet(
    scene(teeShape('#f6f7f8') + placeArt('tee-chest', 'black', 352, 150), 'White shirt, front') +
      scene(teeShape('#f6f7f8', true) + placeArt('tee-back', 'black', 300, 110), 'White shirt, back') +
      scene(capShape('#f6f7f8') + placeCap('black'), 'White cap'),
  ),
};
shots['tee-backs-compare'] = sheet(
  scene(teeShape(C.ink, true) + placeArt('tee-back', 'white', 300, 110), 'Now: the headline, quiet') +
    scene(teeShape(C.ink, true) + placeArt('tee-back-icon', 'white', 300, 112), 'Bolder 1: the check, big') +
    scene(teeShape(C.ink, true) + placeArt('tee-back-bold', 'white', 300, 112), 'Bolder 2: the headline, loud'),
);
// chest close-up: the shirt around the logo, about 3.4 times larger
const closeUp = (fill, way) => `<g transform="translate(-1230 -290) scale(4.2)">${teeShape(fill)}${placeArt('tee-chest-stacked', way, 360, 120)}</g>`;
shots['tee-everyday'] = sheet(
  scene(teeShape(C.ink) + placeArt('tee-chest-stacked', 'white', 360, 120), 'Front: small logo, left chest') +
    scene(teeShape(C.ink, true) + placeArt('tee-nape', 'white', 300, 78), 'Back: tyll.ai under the collar') +
    scene(`<defs><clipPath id="cl"><rect x="40" y="40" width="520" height="640" rx="24"/></clipPath></defs><g clip-path="url(#cl)">${closeUp(C.ink, 'white')}</g>`, 'Close-up of the chest') +
    scene(teeShape('#f6f7f8') + placeArt('tee-chest-stacked', 'black', 360, 120), 'White shirt'),
);
shots['tee-everyday-silver'] = sheet(
  scene(teeShape(C.ink) + placeArt('tee-chest-stacked', 'silver', 360, 120), 'Silver print on black, front') +
    scene(teeShape(C.ink, true) + placeArt('tee-nape', 'silver', 300, 78), 'Silver print, back') +
    scene(`<defs><clipPath id="cl2"><rect x="40" y="40" width="520" height="640" rx="24"/></clipPath></defs><g clip-path="url(#cl2)">${closeUp(C.ink, 'silver')}</g>`, 'Close-up'),
);
const backClose = (name, way) => `<defs><clipPath id="cb-${name}"><rect x="40" y="40" width="520" height="640" rx="24"/></clipPath></defs><g clip-path="url(#cb-${name})"><g transform="translate(-600 -260) scale(3)">${teeShape(C.ink, true)}${placeArt(name, way, 300, 128)}</g></g>`;
shots['tee-slogans-compare'] = sheet(
  scene(teeShape(C.ink, true) + placeArt('tee-slogan-connected', 'white', 300, 128), 'One hotel. Many systems. Finally connected.') +
    scene(teeShape(C.ink, true) + placeArt('tee-slogan-checked', 'white', 300, 128), 'Every night, checked.') +
    scene(teeShape(C.ink, true) + placeArt('tee-slogan-answer', 'white', 300, 128), 'One hotel. One clear answer.') +
    scene(teeShape(C.ink, true) + placeArt('tee-slogan-lastnight', 'white', 300, 128), 'Know what you lost last night.'),
);
shots['tee-slogan-closeups'] = sheet(
  scene(backClose('tee-slogan-connected', 'white'), 'Finally connected') +
    scene(backClose('tee-slogan-checked', 'white'), 'Every night, checked') +
    scene(backClose('tee-slogan-answer', 'white'), 'One clear answer') +
    scene(backClose('tee-slogan-lastnight', 'white'), 'Last night'),
);
shots['tee-connected-compare'] = sheet(
  scene(backClose('tee-slogan-connected', 'white'), 'Now: centred lines') +
    scene(backClose('tee-connected-type', 'white'), 'A: small lead-in, big words') +
    scene(backClose('tee-connected-nodes', 'white'), 'B: the lines connected'),
);
shots['tee-connected-shirts'] = sheet(
  scene(teeShape(C.ink) + placeArt('tee-chest-stacked', 'white', 360, 120), 'Front: small logo') +
    scene(teeShape(C.ink, true) + placeArt('tee-connected-type', 'white', 300, 126), 'Back, A') +
    scene(teeShape(C.ink, true) + placeArt('tee-connected-nodes', 'white', 300, 126), 'Back, B'),
);
shots['tee-connected-centred'] = sheet(
  scene(teeShape(C.ink) + placeArt('tee-chest-stacked', 'white', 360, 120), 'Front: small logo') +
    scene(teeShape(C.ink, true) + placeArt('tee-connected-centred', 'white', 300, 120), 'Back') +
    scene(backClose('tee-connected-centred', 'white'), 'Back, close-up') +
    scene(teeShape('#f6f7f8', true) + placeArt('tee-connected-centred', 'black', 300, 120), 'White shirt, back'),
);
// cap seen from behind: the crown with the strap opening
const capBack = (fill) => {
  const line = fill === C.ink ? '#2c3038' : '#d2d5da';
  const crown = 'M140 330 C140 180 210 132 300 132 C390 132 460 180 460 330 Z';
  return `
<path d="${crown}" fill="${fill}"/>
<path d="${crown}" fill="url(#shade)"/>
<path d="M240 330 C240 286 262 266 300 266 C338 266 360 286 360 330 Z" fill="#c9ccd1"/>
<path d="M234 300 L366 300" stroke="${line}" stroke-width="9" stroke-linecap="round"/>
<rect x="330" y="292" width="20" height="16" rx="2" fill="${C.silverDeep}"/>
<path d="M300 132 L300 266" stroke="${line}" stroke-width="2"/>
<circle cx="300" cy="133" r="7" fill="${fill}" stroke="${line}" stroke-width="2"/>`;
};
const bucket = (fill) => {
  const line = fill === C.ink ? '#2c3038' : '#d2d5da';
  const brim = 'M150 300 C220 286 380 286 450 300 L520 372 C430 398 170 398 80 372 Z';
  const crown = 'M168 304 C170 236 196 186 300 184 C404 186 430 236 432 304 C360 318 240 318 168 304 Z';
  return `
<path d="${brim}" fill="${fill}"/>
<path d="${brim}" fill="#000" fill-opacity="0.24"/>
<path d="${crown}" fill="${fill}"/>
<path d="${crown}" fill="url(#shade)"/>
<path d="M172 286 C240 302 360 302 428 286" fill="none" stroke="${line}" stroke-width="2"/>
<path d="M118 360 C200 380 400 380 482 360" fill="none" stroke="${line}" stroke-width="1.6" stroke-dasharray="5 5"/>`;
};
const placeHat = (name, way, cx, top, mm) => {
  const { w, body } = svgOf(name, way);
  const k = 1 / mm;
  return `<g transform="translate(${cx - (w * k) / 2} ${top}) scale(${k})">${body}</g>`;
};
shots['hat-options'] = sheet(
  scene(capShape(C.ink) + placeHat('hat-front', 'white', 300, 168, 0.5), 'Cap, front: the stacked logo') +
    scene(capBack(C.ink) + placeHat('hat-back', 'white', 300, 226, 0.42), 'Cap, back: Finally connected.') +
    scene(bucket(C.ink) + placeHat('hat-front', 'white', 300, 214, 0.5), 'Bucket hat, front') +
    scene(capShape('#f6f7f8') + placeHat('hat-front', 'black', 300, 168, 0.5), 'White cap'),
);
shots['cap-final'] = sheet(
  scene(capShape(C.ink) + placeHat('hat-front', 'white', 300, 168, 0.5), 'Front') +
    scene(capBack(C.ink) + placeHat('hat-back', 'white', 300, 226, 0.42), 'Back'),
);
for (const [name, html] of Object.entries(shots)) {
  await page.setViewport({ width: 2400, height: 1040, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, `${name}.png`) });
}
await kit.browser.close();
console.log('Artwork:', files.join(', '));
console.log('Wrote print/merch: SVG, PDF and 300 dpi PNG for each, and tee-mockup-black.png, tee-mockup-white.png');
void readFileSync;
