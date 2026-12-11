// LinkedIn profile pictures to sit beside the owner's misty mountain banner (6 Dec 2026; the banner is
// assets/logo/linkedin/banner.webp, 2000 x 500). The check is the official SHORT and LONG from src/config/mark.ts, untouched.
//   a-mountains  a square cut from the banner's own mountains, the white check over it, lifted
//   b-ridge      the polished icon in the banner's ridge blue (assets/logo/appicon/p-ridge, from appicon.mjs)
//   c-black      the polished black app icon (assets/logo/appicon/p-black)
// Writes assets/logo/linkedin/<option>.png (800 x 800, LinkedIn's recommended 400 x 400 at twice the size; a circle
// crop leaves the check whole) and preview.png, each shown on a LinkedIn profile with the banner.
// Run after appicon.mjs: PATH="$HOME/.local/share/node-lts/bin:$PATH" node scripts/logo/linkedin.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { SHORT, LONG } from '../../src/config/mark.ts';

const R = new URL('../../', import.meta.url).pathname;
const OUT = `${R}assets/logo/linkedin/`;
const b64 = (p, type) => `data:${type};base64,${readFileSync(p).toString('base64')}`;
const banner = b64(`${OUT}banner.webp`, 'image/webp');

// The check placed as in appicon.mjs: 56% of the width, centred between its box and its mass
const place = (S, share) => {
  const box = [0, 0, 75.25, 70.083], cx = 40.715, cy = 33.385;
  const k = (S * share) / box[2];
  const ox = (box[2] / 2 + cx) / 2, oy = (box[3] / 2 + cy) / 2;
  return `translate(${(S / 2 - ox * k).toFixed(2)} ${(S / 2 - oy * k).toFixed(2)}) scale(${k.toFixed(4)})`;
};
const S = 800;
// A: the banner's mountains, its sun glow and ridges (x 1230 to 1730 of 2000, the full height), a soft shade for the white
const mountains = `<!doctype html><style>*{margin:0}body{width:${S}px;height:${S}px;overflow:hidden;position:relative;
background:url(${banner}) -${(1230 * S) / 500}px 0/${(2000 * S) / 500}px ${S}px no-repeat}
.shade{position:absolute;inset:0;background:radial-gradient(60% 55% at 50% 50%,rgba(20,36,60,.34),rgba(20,36,60,.12))}
svg{position:absolute;inset:0;filter:drop-shadow(0 ${S * 0.016}px ${S * 0.03}px rgba(10,20,40,.45))}</style>
<div class="shade"></div><svg viewBox="0 0 ${S} ${S}"><g transform="${place(S, 0.56)}" fill="#fff"><path d="${SHORT}"/><path d="${LONG}"/></g></svg>`;

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: S, height: S, deviceScaleFactor: 1 });
await page.setContent(mountains);
await page.screenshot({ path: `${OUT}a-mountains.png` });

// Round 3 (11 Dec 2026): the LinkedIn picture is the app icon itself, plain frosted glass, so they match
const opts = [
  ['Frosted glass', 'The app icon itself: the black check on frosted glass.', 's-frost', 'tyll-linkedin.png'],
].map(([n, note, dir, file]) => [n, note, b64(`${R}assets/logo/appicon/${dir}/app-icon-1024.png`, 'image/png'), file]);
for (const [, , src, file] of opts) {
  await page.setViewport({ width: S, height: S, deviceScaleFactor: 1 });
  await page.setContent(`<style>*{margin:0}img{width:${S}px;height:${S}px;display:block}</style><img src="${src}">`);
  await page.waitForFunction(() => document.images[0].complete);
  await page.screenshot({ path: `${OUT}${file}` });
}

const card = ([n, note, src]) => `<section><h2>${n}</h2><p class="note">${note}</p>
<div class="card"><div class="ban"></div><div class="av"><img src="${src}"></div>
<div class="meta"><b>Tyll</b><span>Purchasing automation for hotels and restaurants</span><em>Berlin, Germany</em></div>
<div class="sq"><img src="${src}"><span>Square, for a company page</span></div></div></section>`;
const html = `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1100px;padding:48px 56px;background:#f3f2ef;font-family:-apple-system,'Segoe UI','Helvetica Neue',sans-serif;color:#191919}
h1{font-size:26px;font-weight:600;margin-bottom:6px}.lead{color:#5e5e5e;margin-bottom:30px;font-size:15px}
section{margin-bottom:34px}h2{font-size:18px;font-weight:600}.note{color:#5e5e5e;font-size:14px;margin:2px 0 10px}
.card{background:#fff;border-radius:10px;overflow:hidden;position:relative;box-shadow:0 0 0 1px rgba(0,0,0,.08);height:330px}
.ban{height:247px;background:url(${banner}) center/cover}
.av{position:absolute;left:24px;top:150px;width:150px;height:150px;border-radius:50%;border:4px solid #fff;overflow:hidden;background:#fff}
.av img,.sq img{width:100%;height:100%;display:block}
.meta{position:absolute;left:192px;top:262px;display:flex;flex-direction:column;gap:2px}
.meta b{font-size:20px}.meta span{font-size:14px}.meta em{font-style:normal;font-size:12.5px;color:#666}
.sq{position:absolute;right:24px;top:262px;display:flex;align-items:center;gap:10px;font-size:12px;color:#666}
.sq img{width:52px;height:52px;border-radius:6px}
</style><h1>LinkedIn picture, beside your banner</h1><p class="lead">The round picture is how a personal profile shows it; the small square is how a company page shows it. The check is untouched.</p>
${opts.map(card).join('')}`;
await page.setViewport({ width: 1100, height: 900, deviceScaleFactor: 2 });
await page.setContent(html);
await page.waitForFunction(() => [...document.images].every((i) => i.complete));
await page.screenshot({ path: `${OUT}preview.png`, fullPage: true });
await browser.close();
console.log('wrote', OUT);
