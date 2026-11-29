// The Tyll brand identity guidelines (16 Nov 2026, the owner: "put this in a brand identity format, with the colours we
// use and everything"). Twelve A4 landscape pages built from the real sources, so they match the website: the logo from
// src/config/mark.ts, the colours and type sizes from src/styles/global.css, the silver wave from src/scripts/wave.ts,
// the photographs from src/assets/photos, and the print pieces and share image as they are.
// Writes brand/tyll-brand-identity.pdf and a PNG of each page in brand/brand-identity-pages/.
// Needs the dev server on :4321 for the website screenshot (skipped if it is not running).
// Run: PATH="$HOME/.local/share/node-lts/bin:$PATH" node scripts/brand/guide.mjs
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import puppeteer from 'puppeteer-core';
import { SHORT, LONG, WORDMARK } from '../../src/config/mark.ts';
import { fontsCss, wave, ROOT } from '../print/lib.mjs';

const sharp = createRequire(`${ROOT}/package.json`)('sharp');
const R = (p) => `${ROOT}/${p}`;
const OUT = R('brand/');
const PAGES = R('brand/brand-identity-pages/');
rmSync(PAGES, { recursive: true, force: true });
mkdirSync(PAGES, { recursive: true });
const DATE = '16 November 2026';

// ---- the site's tokens, read from global.css so the guide never drifts from the website ----
const css = readFileSync(R('src/styles/global.css'), 'utf8');
const tok = (name) => {
  const m = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`no --${name} in global.css`);
  return m[1].toUpperCase();
};
const INK = tok('ink'), NIGHT = tok('night-1'), WHITE = '#FFFFFF';
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cmyk = (h) => {
  const [r, g, b] = rgb(h).map((v) => v / 255), k = 1 - Math.max(r, g, b);
  if (k >= 1) return [0, 0, 0, 100];
  return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map((v) => Math.round(v * 100));
};
const lum = (h) => { const c = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// ---- assets ----
const b64 = (p) => readFileSync(p).toString('base64');
const img = async (p, w, opts = {}) => {
  if (!existsSync(p)) return null;
  let s = sharp(p).resize({ width: w, withoutEnlargement: true });
  if (opts.crop) s = sharp(p).extract(opts.crop).resize({ width: w });
  return `data:image/jpeg;base64,${(await s.jpeg({ quality: 82 }).toBuffer()).toString('base64')}`;
};
const logo = (fill, cls = '') => `<svg class="${cls}" viewBox="-0.5 -0.5 224 81.3" fill="${fill}">${[SHORT, LONG, ...WORDMARK].map((d) => `<path d="${d}"/>`).join('')}</svg>`;
const check = (fill, cls = '') => `<svg class="${cls}" viewBox="-0.5 -0.5 76.3 71.3" fill="${fill}"><path d="${SHORT}"/><path d="${LONG}"/></svg>`;
const word = (fill, cls = '') => `<svg class="${cls}" viewBox="94 -0.5 131 81.3" fill="${fill}">${WORDMARK.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
const waveSvg = (ground, opts = {}) => {
  const w = wave({ id: opts.id ?? 'w', ground, s: 1, tx: 0, ty: 0, stroke: opts.stroke ?? 1.3, phase: opts.phase ?? 0.3, light: opts.light, strength: opts.strength ?? 1 });
  return `<svg class="wave ${opts.cls ?? ''}" viewBox="${opts.vb ?? '0 0 1440 800'}" preserveAspectRatio="${opts.par ?? 'xMidYMid slice'}"><defs>${w.defs}</defs>${w.body}</svg>`;
};
// the hand-drawn check, as src/scripts/checkmark.ts draws it: each stroke a clipped copy slid along its own axis
const unit = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
const SA = unit(9, 34), LA = unit(24, -56);
const drawCheck = (s, l, n) => `<svg viewBox="-0.5 -0.5 76.3 71.3" class="frame"><defs><clipPath id="cs${n}"><path d="${SHORT}"/></clipPath><clipPath id="cl${n}"><path d="${LONG}"/></clipPath></defs>
<path d="${SHORT}" fill="#e6e8eb"/><path d="${LONG}" fill="#e6e8eb"/>
<g clip-path="url(#cs${n})"><path d="${SHORT}" fill="${INK}" transform="translate(${-SA[0] * (1 - s) * 40} ${-SA[1] * (1 - s) * 40})"/></g>
<g clip-path="url(#cl${n})"><path d="${LONG}" fill="${INK}" transform="translate(${-LA[0] * (1 - l) * 60} ${-LA[1] * (1 - l) * 60})"/></g></svg>`;

const photos = {};
for (const [k, f] of Object.entries({ chef: 'stock-chef.jpg', buffet: 'sales-buffet.jpg', reception: 'reconciliation-reception.jpg', lobby: 'book-lobby.jpg', produce: 'forecast-produce.jpg', lounge: 'faq-lounge.jpg', shelf: 'stock-shelf.jpg', banquet: 'events-banquet.jpg' })) {
  photos[k] = await img(R(`src/assets/photos/${f}`), 900);
}
const hotel = `data:image/webp;base64,${b64(R('public/media/hero/square-1920.webp'))}`;
const og = await img(R('public/media/og-en.jpg'), 1000);
const rollup = await img(R('print/mockups/rollup_standing.png'), 900);
const flyer = await img(R('print/mockups/flyer_folded.png'), 1100);

// the website, as it is now (skipped if the dev server is not running)
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();
let site = null, sitePage = null;
try {
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto('http://localhost:4321/en/', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1200));
  site = `data:image/jpeg;base64,${(await page.screenshot({ type: 'jpeg', quality: 80 })).toString('base64')}`;
  await page.goto('http://localhost:4321/en/how-it-works/', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1200));
  sitePage = `data:image/jpeg;base64,${(await page.screenshot({ type: 'jpeg', quality: 80 })).toString('base64')}`;
} catch (e) {
  console.log('website screenshots skipped:', e.message);
}

// ---- colour data ----
const core = [
  ['Ink', 'ink', 'Words, the logo, the one solid button. Never pure black.'],
  ['White', null, 'The page. Most of every layout is white space.'],
  ['Night', 'night-1', 'Dark bands, the closing section, the logo on dark.'],
  ['Silver', 'silver', 'The wave, quiet surfaces, dividers on dark.'],
];
const greys = [['Silver light', 'silver-light'], ['Page deep', 'page-deep'], ['Grey 300', 'sand-300'], ['Grey 600', 'sand-600'], ['Silver deep', 'silver-deep'], ['Steel', 'steel'], ['Graphite', 'graphite']];
const tones = [
  ['Teal', 'demo-teal', 'Log waste, Stock'],
  ['Violet', 'tone-violet', 'Predictions'],
  ['Blue', 'tone-blue', 'Revenue, Reconciliation'],
  ['Rose', 'tone-rose', 'Drinks control'],
];
const hexOf = (k) => (k ? tok(k) : WHITE);
const swatch = ([name, key, note], big) => {
  const h = hexOf(key), [r, g, b] = rgb(h), [c, m, y, k] = cmyk(h), dark = lum(h) < 0.4;
  return `<div class="sw ${big ? 'big' : ''}" style="--c:${h};color:${dark ? WHITE : INK};${h === WHITE ? 'border:.3mm solid #dcdfe3' : ''}">
    <b>${name}</b><span>${h}</span>${big ? `<span>RGB ${r} ${g} ${b}</span><span>CMYK ${c} ${m} ${y} ${k}</span>` : ''}${note && big ? `<em>${note}</em>` : ''}</div>`;
};

// ---- the document ----
const P = (n, title, body, opts = {}) => `<section class="page ${opts.cls ?? ''}" id="p${n}">
${opts.bare ? '' : `<header><span class="eyebrow">${String(n).padStart(2, '0')} · ${title}</span>${logo(opts.dark ? WHITE : INK, 'hlogo')}</header>`}
${body}
${opts.bare ? '' : `<footer><span>Tyll brand identity</span><span>${DATE}</span><span>${n} / 12</span></footer>`}
</section>`;

const pages = [
  // 1 cover
  P(1, '', `<div class="cover">${waveSvg(NIGHT, { id: 'cw', stroke: 1.6, strength: 1.3 })}
    <div class="cover-in">${logo(WHITE, 'clogo')}<h1>Brand identity</h1><p>The logo, colour, type, imagery and voice of Tyll, and how they come together.</p><span class="meta">Version 1 · ${DATE}</span></div></div>`, { bare: true, cls: 'dark' }),

  // 2 contents and the brand in one page
  P(2, 'The brand', `<div class="grid2">
    <div><h2 class="big">Know what your hotel lost last night.</h2>
      <p class="lead">Tyll is a hospitality operations platform. It brings together the information hotels already have, finds where money slips away in stock, purchasing and revenue, and turns it into one clear list each morning.</p>
      <div class="three"><div><b>Quiet</b><p>White space, light headings, one action at a time. Like a well-run hotel, nothing shouts.</p></div><div><b>Exact</b><p>Every number has a source. Every check means something was actually checked.</p></div><div><b>Hospitable</b><p>Written for owners, general managers and hospitality groups, in their own words.</p></div></div>
    </div>
    <div class="toc"><span class="eyebrow">Contents</span><ol>
      ${['The brand', 'Logo', 'Logo construction', 'Using the logo', 'Colour', 'Product colours', 'Typography', 'Graphic elements', 'Photography', 'Voice and words', 'In use'].map((t, i) => `<li><span>${String(i + 2).padStart(2, '0')}</span>${t}</li>`).join('')}
    </ol>
    <p class="note">Built from the website’s own files, so the values here are the ones the site uses. Logo files: brand/tyll-logo-kit.</p></div>
  </div>`),

  // 3 logo
  P(3, 'Logo', `<div class="logo-hero"><div class="tile">${logo(INK, 'lg')}</div><div class="tile night">${logo(WHITE, 'lg')}</div></div>
  <div class="grid3 under">
    <div><h3>The logo</h3><p>The check and the word together. This is the logo in almost every case: website, print, documents, share images.</p></div>
    <div class="row-c"><div class="tile sm">${check(INK, 'ck')}</div><div class="tile sm night">${check(WHITE, 'ck')}</div><div><h3>The check alone</h3><p>Only where the word cannot be read: favicon, app icon, profile pictures, small stamps.</p></div></div>
    <div><h3>Two colours only</h3><p>Ink on light grounds, white on dark grounds and photographs. Never another colour, never a gradient.</p></div>
  </div>`),

  // 4 construction
  P(4, 'Logo construction', `<div class="grid2 wide-l">
    <div class="tile construct"><svg viewBox="-12 -16 248 112">
      <line x1="-12" x2="236" y1="60" y2="60" class="g"/><line x1="-12" x2="236" y1="17.137" y2="17.137" class="g"/><line x1="-12" x2="236" y1="2.746" y2="2.746" class="g"/><line x1="-12" x2="236" y1="80.271" y2="80.271" class="g"/>
      <text x="234" y="58.6" class="gl">baseline</text><text x="234" y="15.7" class="gl">x-height</text><text x="234" y="1.4" class="gl">ascender</text><text x="234" y="78.9" class="gl">descender</text>
      <line x1="53.07" y1="1.96" x2="33.55" y2="48.2" class="a"/><line x1="184.999" y1="17.137" x2="158.461" y2="80.271" class="a"/>
      <g fill="${INK}">${[SHORT, LONG, ...WORDMARK].map((d) => `<path d="${d}"/>`).join('')}</g>
      <text x="58" y="-6" class="al">67°</text><text x="186" y="-6" class="al">67°</text>
    </svg></div>
    <div><h2>One drawing, one slope.</h2>
      <ul class="facts">
        <li><b>The check</b> is two blocks: a short one coming down and a long one rising, with a narrow gap between them.</li>
        <li><b>The y is a check too.</b> A long stroke ending in a point and a short one cut parallel to it, across the same gap.</li>
        <li><b>The l’s are cut</b> at the top, rising to the right the way the check rises.</li>
        <li><b>One slope.</b> The check’s long stroke and the y lean at the same 67°.</li>
        <li><b>Heavy and upright.</b> The letters are as heavy as the check, so the two read as one.</li>
        <li><b>Drawn, not typed.</b> There is no Tyll font. Always use the logo files; never retype the word.</li>
      </ul></div>
  </div>
  <div class="letters">${word(INK, 'wd')}<p>The four letters on their own, for reference only. The word is never used without the check.</p></div>`),

  // 5 using the logo
  P(5, 'Using the logo', `<div class="grid3">
    <div><h3>Clear space</h3><div class="tile clear"><svg viewBox="-34 -34 292 149"><rect x="-24.4" y="-24.4" width="272.8" height="129.8" class="cs"/><g fill="${INK}">${[SHORT, LONG, ...WORDMARK].map((d) => `<path d="${d}"/>`).join('')}</g><rect x="96.48" y="-24.4" width="39.6" height="24.4" class="cx"/><text x="116" y="-28" class="gl c">2.8 × the T’s bar</text></svg></div><p>Keep this space free of text, edges and other marks on every side.</p></div>
    <div><h3>Minimum size</h3><div class="tile sizes"><div>${logo(INK, 's1')}<span>Print: 24 mm wide</span></div><div>${logo(INK, 's2')}<span>Screen: 72 px wide</span></div><div>${check(INK, 's3')}<span>Smaller: the check alone</span></div></div><p>Below these sizes the gap in the check closes up. Use the check on its own instead.</p></div>
    <div><h3>On photographs</h3><div class="tile onphoto" style="background-image:url(${hotel})"><div class="shade"></div>${logo(WHITE, 'pl')}</div><p>White, over the darkest part of the picture or a soft dark shade. Never on a busy, bright area.</p></div>
  </div>
  <h3 class="dont-h">Never</h3>
  <div class="donts">
    <div><div class="tile d">${logo(INK, 'dl stretch')}</div><span>Stretch or squash it</span></div>
    <div><div class="tile d">${logo('#0F766E', 'dl')}</div><span>Recolour it</span></div>
    <div><div class="tile d"><span class="retype">${check(INK, 'rc')}<span>Tyll</span></span></div><span>Retype the word</span></div>
    <div><div class="tile d">${logo(INK, 'dl rot')}</div><span>Rotate or tilt it</span></div>
    <div><div class="tile d"><svg class="dl" viewBox="-1 -1 226 83.3" fill="none" stroke="${INK}" stroke-width="1.2">${[SHORT, LONG, ...WORDMARK].map((d) => `<path d="${d}"/>`).join('')}</svg></div><span>Outline it</span></div>
    <div><div class="tile d">${logo(INK, 'dl shadow')}</div><span>Add shadows or effects</span></div>
  </div>`),

  // 6 colour
  P(6, 'Colour', `<h2>Black, white and silver.</h2><p class="lead narrow">The brand is ink on white, with silver for lines and quiet surfaces and night blue for dark bands. Colour comes from photographs, never from the layout.</p>
  <div class="core">${core.map((c) => swatch(c, true)).join('')}</div>
  <div class="split"><div><span class="eyebrow">Greys, for surfaces, lines and secondary text</span><div class="greys">${greys.map((g) => swatch([g[0], g[1]], false)).join('')}</div></div>
  <div><span class="eyebrow">Roughly how much of each</span><div class="ratio"><i style="flex:62;background:#fff;border:.3mm solid #dcdfe3"></i><i style="flex:16;background:${INK}"></i><i style="flex:12;background:${tok('silver')}"></i><i style="flex:10;background:${NIGHT}"></i></div><div class="ratio-l"><span style="flex:62">White 60%</span><span style="flex:16">Ink</span><span style="flex:12">Silver</span><span style="flex:10">Night</span></div>
  <p class="note">Ink on white is ${contrast(INK, WHITE).toFixed(1)}:1 and white on night ${contrast(WHITE, NIGHT).toFixed(1)}:1. CMYK values are a starting point: proof them with the printer.</p></div></div>`),

  // 7 product colours
  P(7, 'Product colours', `<div class="grid2">
    <div><h2>A touch of colour, for the product only.</h2><p class="lead">Each part of the product has the colour it carries in the Tyll software. The website uses it in small touches on that solution’s page: its icon, one word of the headline, the numbers above the film. Nowhere else.</p>
    <div class="tones">${tones.map(([n, k, use]) => { const h = tok(k); return `<div class="tone"><i style="background:${h}"></i><div><b>${n}</b><span>${h} · ${contrast(h, WHITE).toFixed(1)}:1 on white</span><em>${use}</em></div></div>`; }).join('')}</div></div>
    <div><div class="tile example"><span class="eyebrow" style="color:${tok('tone-violet')}">Predictions</span><p class="q">Do you know what to <span style="color:${tok('tone-violet')}">buy</span> next week?</p><div class="see">${[1, 2, 3].map((i) => `<span style="color:${tok('tone-violet')}">${i}</span>`).join('')}</div></div>
    <h3>The rules</h3><ul class="facts"><li>Only on solution pages and in product screens.</li><li>Small: an icon, a word, a number, a thin progress bar. Never a background or a large area.</li><li>Never in print. Print is black, white and silver only.</li><li>Never beige, cream, warm tan, gold or red as new colours.</li></ul></div>
  </div>`),

  // 8 typography
  P(8, 'Typography', `<div class="grid2 type">
    <div class="spec"><span class="eyebrow">Headings</span><div class="aa serif">Aa</div><b>Newsreader Light</b><p class="alpha serif">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 € % ×</p><p class="note">Light, open, never bold or tightly spaced. Regular only in print that must carry across a hall.</p></div>
    <div class="spec"><span class="eyebrow">Everything you read</span><div class="aa sans">Aa</div><b>Source Sans 3 Regular and Semibold</b><p class="alpha sans">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 € % ×</p><p class="note">Text, buttons and labels. Semibold for buttons and small spaced capitals.</p></div>
  </div>
  <div class="scale">
    <div><span>Hero · 56–72 px</span><p class="serif" style="font-size:25pt">Know what your hotel lost last night.</p></div>
    <div><span>Section heading · 32–48 px</span><p class="serif" style="font-size:17pt">Three places your hotel loses money.</p></div>
    <div><span>Lead · 18–20 px</span><p style="font-size:11.5pt">Read only. Nothing to install. Nothing to replace.</p></div>
    <div><span>Body · 18 px</span><p style="font-size:10pt">Tyll reads last night’s sales from the system you already use.</p></div>
    <div><span>Label · 13 px, spaced capitals</span><p class="lbl">How it works · Stock and waste</p></div>
  </div>
  <div class="arabic"><span class="eyebrow">Arabic</span><p class="ar-h" dir="rtl">اعرف ما خسره فندقك الليلة الماضية.</p><p class="note">Noto Naskh Arabic for headings, Noto Sans Arabic for text, set right to left. All fonts are free to use (SIL Open Font Licence).</p></div>`),

  // 9 graphic elements
  P(9, 'Graphic elements', `<div class="grid2 ge">
    <div><div class="tile wavebox night">${waveSvg(NIGHT, { id: 'gw1', stroke: 1.8, strength: 1.3, vb: '-80 110 1600 640', par: 'none' })}</div><div class="tile wavebox light">${waveSvg('#ffffff', { id: 'gw2', stroke: 1.8, light: true, strength: 1.3, vb: '-80 110 1600 640', par: 'none' })}</div>
      <h3>The silver wave</h3><p>Thirteen fine lines moving as one ribbon, like threads in fabric. On night bands it shines; on white it is quiet silver. It moves slowly on the website and stands still in print.</p></div>
    <div>
      <h3>The check, drawn by hand</h3><div class="frames">${[[0, 0], [0.55, 0], [1, 0.35], [1, 1]].map(([s, l], i) => drawCheck(s, l, i)).join('')}</div><p>The short stroke comes down, then the long one flicks up: the check draws itself once, like a pen.</p>
      <h3>Ticks</h3><ul class="ticks"><li>Every tab, receipt and invoice checked</li><li>Know where your stock goes</li><li>One order list every morning</li></ul>
      <h3>Buttons and cards</h3><div class="btns"><span class="b solid">Book a demo →</span><span class="b outline">Try the demo →</span><span class="b link">See how it works →</span></div>
      <div class="cardrow"><div class="cd"><b>18%</b><span>of what food service buys is thrown away</span></div><p class="note">Round corners (16 to 24 px), a hairline border, a soft shadow. One solid button per screen, pill shaped.</p></div>
    </div>
  </div>`),

  // 10 photography
  P(10, 'Photography', `<div class="photos">${['chef', 'buffet', 'reception', 'lobby', 'produce', 'shelf'].map((k) => photos[k] ? `<div style="background-image:url(${photos[k]})"></div>` : '').join('')}</div>
  <div class="grid3 under">
    <div><h3>Real hotels at work</h3><p>Real photographs, from free libraries (Pexels, Unsplash) or our own. People counting, cooking, receiving, serving. Natural light, never staged smiles.</p></div>
    <div><h3>Colour lives here</h3><p>Photographs keep their own colours: they are where the warmth of the brand comes from. Under text, a soft dark shade keeps words readable (at least 4.5:1).</p></div>
    <div><h3>Never</h3><p>No alcohol (bottles, glasses of wine or beer): Tyll sells in the Gulf. No readable signage or other brands’ logos. No generated pictures, except the homepage hotel film.</p></div>
  </div>`),

  // 11 voice
  P(11, 'Voice and words', `<div class="grid2">
    <div><h2>Short, concrete, calm.</h2>
      <ul class="facts"><li><b>One question from their day.</b> Headlines name a real moment: last night, next week, the bar, the count.</li><li><b>Numbers with a source.</b> Every figure says where it comes from. Our own pilot figure says so.</li><li><b>Plain words.</b> No jargon, no exclamation marks, no em dashes, no urgency.</li><li><b>Never invented.</b> No testimonials, quotes or results we do not have.</li><li><b>Sentence case</b> everywhere, also in buttons and headings.</li></ul></div>
    <div><div class="say"><div class="do"><span class="eyebrow">Write</span><p class="serif">Know what your hotel lost last night. And what to buy next week.</p><p class="serif">Three places your hotel loses money.</p><p class="serif">Read only. Nothing to install. Nothing to replace.</p></div>
      <div class="dont"><span class="eyebrow">Not</span><p>Revolutionise your hotel with our AI-powered platform!</p><p>Limited offer — sign up today and save 50%</p><p>“Tyll changed everything for us.” (a quote nobody said)</p></div></div>
      <h3>The two buttons</h3><div class="btns"><span class="b solid">Book a demo →</span><span class="b outline">Try the demo →</span></div><p class="note">Always these words, in every language’s own translation. Book a demo is the main action everywhere.</p></div>
  </div>`),

  // 12 in use
  P(12, 'In use', `<div class="apps">
    ${site ? `<figure class="a-site"><div class="browser"><i></i><i></i><i></i></div><img src="${site}"><figcaption>Website, homepage</figcaption></figure>` : ''}
    ${og ? `<figure class="a-og"><img src="${og}"><figcaption>Share image, when a link is posted</figcaption></figure>` : ''}
    ${rollup ? `<figure class="a-roll"><img src="${rollup}"><figcaption>Roll-up, 850 × 2000 mm</figcaption></figure>` : ''}
    ${flyer ? `<figure class="a-fly"><img src="${flyer}"><figcaption>Pamphlet, A4 folded to DIN long</figcaption></figure>` : ''}
    <figure class="a-card"><div class="cards"><div class="bc f">${logo(INK, 'bl')}</div><div class="bc b">${check(WHITE, 'bk')}<b>First Last</b><span>Role</span><span>info@tyll.ai · tyll.ai</span></div></div><figcaption>Business card, 85 × 55 mm</figcaption></figure>
  </div>`),
];

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><style>${fontsCss()}
@font-face{font-family:'Naskh';src:url(data:font/woff2;base64,${b64(R('public/fonts/noto-naskh-arabic.woff2'))}) format('woff2')}
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff}
body{font:9.6pt/1.5 'Source Sans 3',sans-serif;color:${INK};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:297mm;height:210mm;position:relative;overflow:hidden;padding:16mm 18mm 15mm;display:flex;flex-direction:column;gap:7mm;break-after:page;background:#fff}
.page>header{display:flex;justify-content:space-between;align-items:center;height:6mm;flex:none}
.hlogo{height:5.2mm}
.page>footer{position:absolute;left:18mm;right:18mm;bottom:8mm;display:flex;justify-content:space-between;font-size:7pt;color:#8a9099;letter-spacing:.04em}
.eyebrow{font-weight:600;font-size:7pt;letter-spacing:.16em;text-transform:uppercase;color:#8a9099;display:block}
h1{font:300 46pt/1.05 'Newsreader',serif}
h2{font:300 22pt/1.15 'Newsreader',serif;margin-bottom:4mm}
h2.big{font-size:30pt;margin-bottom:6mm}
h3{font:400 12.5pt/1.25 'Newsreader',serif;margin:0 0 2mm}
p{color:#3d424a}
.lead{font-size:11.5pt;line-height:1.55;color:#2a2e34}
.narrow{max-width:190mm;margin-top:-2mm}
.note{font-size:7.8pt;color:#6b717a;margin-top:2.5mm}
.serif{font-family:'Newsreader',serif;font-weight:300}
.tile{border-radius:3mm;background:#f4f5f7;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.tile.night,.night{background:${NIGHT}}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12mm;flex:1;min-height:0}
.grid2.wide-l{grid-template-columns:1.25fr 1fr}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:9mm}
/* cover */
.page.dark{background:${NIGHT};color:#fff;padding:0}
.cover{position:absolute;inset:0}
.cover .wave{position:absolute;inset:0;width:100%;height:100%}
.cover-in{position:absolute;left:24mm;top:30mm;right:24mm}
.clogo{height:20mm;display:block;margin-bottom:26mm}
.cover h1{color:#fff;margin-bottom:5mm}
.cover p{color:rgba(255,255,255,.75);font-size:13pt;max-width:150mm}
.cover .meta{position:absolute;top:150mm;left:0;font-size:8pt;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.55)}
/* page 2 */
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:9mm}
.three b{font:400 14pt 'Newsreader',serif;display:block;margin-bottom:1.5mm;color:${INK}}
.three p{font-size:9pt}
.toc{background:#f4f5f7;border-radius:3mm;padding:9mm 10mm;align-self:start}
.toc ol{list-style:none;margin-top:4mm}
.toc li{display:flex;gap:6mm;padding:2.1mm 0;border-bottom:.25mm solid #e1e4e8;font:300 12.5pt 'Newsreader',serif}
.toc li span{font:600 8pt 'Source Sans 3';color:#8a9099;width:6mm;padding-top:1.2mm}
/* page 3 */
.logo-hero{display:grid;grid-template-columns:1fr 1fr;gap:6mm;flex:1;min-height:0}
.lg{width:62%}
.under{flex:none}
.row-c{display:grid;grid-template-columns:auto auto 1fr;gap:3mm;align-items:start}
.row-c .tile.sm{width:17mm;height:17mm;margin:0}
.ck{width:62%}
/* page 4 */
.construct svg{width:94%}
.construct .g{stroke:#c8ccd2;stroke-width:.3}
.construct .a{stroke:#8a9099;stroke-width:.35;stroke-dasharray:1.6 1.2}
.gl{font:3.6px 'Source Sans 3';fill:#8a9099;text-anchor:end}
.gl.c{text-anchor:middle}
.al{font:600 4.2px 'Source Sans 3';fill:#5d636c}
.facts{list-style:none}
.facts li{padding:2mm 0 2mm 5mm;border-bottom:.25mm solid #e6e8eb;position:relative;color:#3d424a;font-size:9.4pt}
.facts li::before{content:'';position:absolute;left:0;top:4.1mm;width:2mm;height:.35mm;background:${INK}}
.facts b{color:${INK}}
.letters{display:flex;align-items:center;gap:8mm;flex:none}
.wd{height:15mm}
.letters p{font-size:8.5pt;color:#6b717a;max-width:90mm}
/* page 5 */
.clear svg{width:88%}
.cs{fill:none;stroke:#a3a9b2;stroke-width:.6;stroke-dasharray:2.4 2}
.cx{fill:#c8cdd4;opacity:.55}
.grid3 .tile{height:38mm;margin-bottom:2.5mm}
.sizes{flex-direction:row;align-items:flex-end;justify-content:space-between;padding:0 5mm 5mm;gap:3mm}
.sizes>div{display:flex;flex-direction:column;gap:2mm;font-size:6.6pt;line-height:1.25;color:#6b717a}
.sizes>div:nth-child(1){width:26mm}.sizes>div:nth-child(2){width:21mm}.sizes>div:nth-child(3){width:15mm}
.s1{width:24mm}.s2{width:19mm}.s3{width:6mm}
.onphoto{background:center 55%/cover}
.onphoto .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,12,18,.55),rgba(9,12,18,.2))}
.pl{width:46%;position:relative}
.dont-h{margin-top:1mm}
.donts{display:grid;grid-template-columns:repeat(6,1fr);gap:4mm;flex:none;margin-top:-3mm}
.donts .tile{height:21mm;margin-bottom:1.6mm}
.donts>div>span{font-size:8pt;color:#3d424a;padding-left:5mm;position:relative}
.donts>div>span::before{content:'×';position:absolute;left:0;top:-.3mm;font-weight:600;color:${INK}}
.dl{width:68%}
.stretch{transform:scaleX(1.35) scaleY(.75)}
.rot{transform:rotate(-12deg)}
.shadow{filter:drop-shadow(1.2mm 1.2mm 1mm rgba(0,0,0,.45))}
.retype{display:flex;align-items:center;gap:1.5mm;font:italic 400 16pt 'Newsreader',serif}
.rc{height:5.5mm}
/* page 6 */
.core{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;flex:none}
.sw{border-radius:2.5mm;padding:3mm 3.5mm;background:var(--c);display:flex;flex-direction:column;justify-content:flex-end;font-size:7.5pt;gap:.3mm}
.sw.big{height:52mm}
.sw b{font-weight:600;font-size:10pt;margin-bottom:.5mm}
.sw em{font-style:normal;font-size:7.6pt;opacity:.85;margin-top:2mm;line-height:1.35}
.split{display:grid;grid-template-columns:1.35fr 1fr;gap:12mm;flex:none}
.greys{display:grid;grid-template-columns:repeat(7,1fr);gap:2.5mm;margin-top:3mm}
.greys .sw{height:22mm;font-size:6.6pt;padding:2mm 2.3mm}
.greys .sw b{font-size:7.4pt}
.ratio{display:flex;height:10mm;border-radius:2mm;overflow:hidden;margin-top:3mm}
.ratio-l{display:flex;font-size:7pt;color:#6b717a;margin-top:1.5mm}
/* page 7 */
.tones{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:6mm}
.tone{display:flex;gap:3.5mm;align-items:center}
.tone i{width:14mm;height:14mm;border-radius:2.5mm;flex:none}
.tone b{display:block;font-size:10pt}
.tone span,.tone em{display:block;font-size:7.6pt;color:#6b717a;font-style:normal}
.example{flex-direction:column;align-items:flex-start;padding:9mm 10mm;height:auto;margin-bottom:6mm;background:#fff;border:.3mm solid #e1e4e8}
.example .q{font:300 21pt/1.15 'Newsreader',serif;color:${INK};margin:2mm 0 5mm}
.see{display:flex;gap:3mm}
.see span{width:8mm;height:8mm;border-radius:50%;border:.35mm solid currentColor;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:8pt}
/* page 8 */
.type{flex:none;gap:10mm}
.aa{font-size:58pt;line-height:1;margin:1mm 0 2mm}
.aa.serif{font-weight:300}.aa.sans{font-family:'Source Sans 3'}
.spec b{font-size:10pt}
.alpha{font-size:11pt;line-height:1.45;color:${INK};margin-top:1.5mm}
.alpha.sans{font-family:'Source Sans 3'}
.scale{display:grid;grid-template-columns:repeat(5,auto);gap:7mm;align-items:end;border-top:.25mm solid #e1e4e8;padding-top:4mm;flex:none}
.scale span{font-size:6.8pt;color:#8a9099;display:block;margin-bottom:1mm;letter-spacing:.04em}
.scale p{color:${INK};line-height:1.15}
.lbl{font-weight:600;font-size:7pt;letter-spacing:.16em;text-transform:uppercase;color:#5d636c!important}
.arabic{display:flex;align-items:baseline;gap:8mm;flex:none}
.ar-h{font:400 17pt 'Naskh',serif;color:${INK}}
.arabic .note{margin:0;max-width:95mm}
/* page 9 */
.ge{gap:12mm}
.ge h3{margin-top:4mm}.ge h3:first-child{margin-top:0}
.wavebox{height:40mm;margin-bottom:3mm}
.wavebox .wave{position:absolute;inset:0;width:100%;height:100%}
.wavebox.light{background:#fff;border:.3mm solid #e1e4e8}
.frames{display:flex;gap:4mm;margin-bottom:2mm}
.frame{height:13mm;background:#f4f5f7;border-radius:2mm;padding:2.2mm;width:20mm}
.ticks{list-style:none;margin-bottom:4mm}
.ticks li{padding-left:6mm;position:relative;font-size:9.5pt;margin-bottom:.8mm}
.ticks li::before{content:'';position:absolute;left:.5mm;top:1.3mm;width:3.2mm;height:1.7mm;border-left:.45mm solid ${INK};border-bottom:.45mm solid ${INK};transform:rotate(-45deg)}
.btns{display:flex;gap:3mm;align-items:center;margin-bottom:4mm}
.b{font-weight:600;font-size:8.5pt;border-radius:99px;padding:2.4mm 5mm}
.b.solid{background:${INK};color:#fff}
.b.outline{border:.35mm solid ${INK}}
.b.link{text-decoration:underline;text-underline-offset:1mm;padding-left:1mm}
.cardrow{display:flex;gap:6mm;align-items:center}
.cd{border-radius:22px;border:.3mm solid #e6e8eb;box-shadow:0 1px 2px rgba(20,22,26,.04),0 8px 24px -14px rgba(20,22,26,.25);padding:4mm 5mm;width:52mm;flex:none}
.cd b{font:300 22pt/1 'Newsreader',serif;display:block;margin-bottom:1mm}
.cd span{font-size:8pt;color:#3d424a}
/* page 10 */
.photos{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:3mm;flex:1;min-height:0}
.photos div{background:center/cover;border-radius:2.5mm}
/* page 11 */
.say{display:grid;grid-template-columns:1fr;gap:4mm;margin-bottom:5mm}
.do,.dont{border-radius:3mm;padding:5mm 6mm}
.do{background:#f4f5f7}
.do p{font-size:13pt;color:${INK};line-height:1.25;margin-top:1.8mm}
.dont{border:.3mm dashed #c8ccd2}
.dont p{font-size:9pt;color:#8a9099;text-decoration:line-through;margin-top:1mm}
/* page 12 */
.apps{display:grid;grid-template-columns:1.45fr 1fr .62fr;grid-template-rows:72mm 72mm;gap:5mm;flex:none}
.apps figure{display:grid;grid-template-rows:minmax(0,1fr) auto;min-height:0}
.apps figcaption{font-size:7.4pt;color:#6b717a;margin-top:1.6mm}
.apps img{width:100%;height:100%;min-height:0;object-fit:cover;border-radius:2.5mm;display:block}
.a-site{grid-row:1;grid-column:1;grid-template-rows:auto minmax(0,1fr) auto!important}
.a-site img{border-radius:0 0 2.5mm 2.5mm;object-position:top}
.browser{height:4.5mm;background:#e6e8eb;border-radius:2.5mm 2.5mm 0 0;display:flex;gap:1.2mm;align-items:center;padding-left:2.5mm;flex:none}
.browser i{width:1.6mm;height:1.6mm;border-radius:50%;background:#c8ccd2}
.a-og{grid-row:1;grid-column:2}
.a-og img{object-fit:contain;background:#f4f5f7}
.a-roll{grid-row:1/3;grid-column:3}
.a-roll img{object-fit:cover;object-position:center 30%}
.a-fly{grid-row:2;grid-column:1}
.a-fly img{object-fit:cover}
.a-card{grid-row:2;grid-column:2}
.cards{height:100%;background:#f4f5f7;border-radius:2.5mm;display:flex;gap:4mm;align-items:center;justify-content:center}
.bc{width:34mm;height:22mm;border-radius:1mm;box-shadow:0 4mm 8mm -3mm rgba(20,22,26,.3),0 .2mm .6mm rgba(20,22,26,.2);position:relative}
.bc.f{background:#fff;display:flex;align-items:center;justify-content:center}
.bl{width:58%}
.bc.b{background:${INK};color:#fff;padding:2.6mm 3mm;display:flex;flex-direction:column;justify-content:flex-end;font-size:4.6pt;line-height:1.5}
.bc.b b{font:400 6.5pt 'Newsreader',serif}
.bc.b span{opacity:.75}
.bk{position:absolute;right:3mm;top:3mm;height:3.4mm}

</style>${pages.join('\n')}</html>`;

writeFileSync(R('brand/.guide-preview.html'), html);
await page.setViewport({ width: 1123, height: 794, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
writeFileSync(`${OUT}tyll-brand-identity.pdf`, await page.pdf({ width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true }));
for (let i = 1; i <= pages.length; i++) {
  const el = await page.$(`#p${i}`);
  await el.screenshot({ path: `${PAGES}page-${String(i).padStart(2, '0')}.png` });
}
// overflow check: anything that spills past its page
const spills = await page.evaluate(() => [...document.querySelectorAll('.page')].flatMap((p, i) => {
  const r = p.getBoundingClientRect();
  return [...p.querySelectorAll('*')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.bottom > r.bottom + 1 || b.right > r.right + 1); }).slice(0, 3).map((e) => `page ${i + 1}: ${e.tagName.toLowerCase()}.${e.className?.baseVal ?? e.className}`);
}));
await browser.close();
rmSync(R('brand/.guide-preview.html'));
console.log(spills.length ? 'Spills:\n' + spills.join('\n') : 'No page overflows.');
console.log('wrote brand/tyll-brand-identity.pdf and brand/brand-identity-pages/');
