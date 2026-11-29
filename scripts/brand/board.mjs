// The Tyll brand board (16 Nov 2026, the owner: "a board that shows off the logo, our text, the colours we use and
// designs, in one page that shows our brand, like professional brand identities look"). One page, a grid of tiles:
// the logo, the logo on night with the silver wave, the app icon, the colours, the type, the logo on a photograph,
// a headline with the buttons, the website, business cards. Built from the real sources: the logo from
// src/config/mark.ts, colours from src/styles/global.css, the wave from src/scripts/wave.ts, the hero photograph,
// and a live screenshot of the homepage (needs the dev server on :4321; a still of the hero is used without it).
// Writes brand/tyll-brand-board.png (3840 px wide) and brand/tyll-brand-board.pdf.
// Run: PATH="$HOME/.local/share/node-lts/bin:$PATH" node scripts/brand/board.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { SHORT, LONG, WORDMARK } from '../../src/config/mark.ts';
import { fontsCss, wave, ROOT } from '../print/lib.mjs';

const R = (p) => `${ROOT}/${p}`;
const css = readFileSync(R('src/styles/global.css'), 'utf8');
const tok = (n) => { const m = css.match(new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`)); if (!m) throw new Error(`no --${n}`); return m[1].toUpperCase(); };
const INK = tok('ink'), NIGHT = tok('night-1'), STEEL = tok('steel'), SILVER = tok('silver'), SILVER_L = tok('silver-light'), SILVER_D = tok('silver-deep');
const b64 = (p) => readFileSync(p).toString('base64');
const hero = `data:image/webp;base64,${b64(R('public/media/hero/square-1920.webp'))}`;

const all = [SHORT, LONG, ...WORDMARK];
const logo = (fill, cls = '') => `<svg class="${cls}" viewBox="-0.5 -0.5 224 81.3" fill="${fill}">${all.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
const check = (fill, cls = '') => `<svg class="${cls}" viewBox="-0.5 -0.5 76.3 71.3" fill="${fill}"><path d="${SHORT}"/><path d="${LONG}"/></svg>`;
const waveSvg = (ground, o = {}) => {
  const w = wave({ id: o.id, ground, s: 1, tx: 0, ty: 0, stroke: o.stroke ?? 1.6, phase: o.phase ?? 0.3, light: o.light, strength: o.strength ?? 1.3 });
  return `<svg class="wave" viewBox="${o.vb ?? '-80 60 1600 760'}" preserveAspectRatio="none"><defs>${w.defs}</defs>${w.body}</svg>`;
};

// the website, as it is now
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();
let site = hero;
try {
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto('http://localhost:4321/en/', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1200));
  site = `data:image/jpeg;base64,${(await page.screenshot({ type: 'jpeg', quality: 86 })).toString('base64')}`;
} catch (e) {
  console.log('website screenshot skipped, using the hero photograph:', e.message);
}

const swatches = [['Ink', INK, '#fff'], ['Night', NIGHT, '#fff'], ['Steel', STEEL, '#fff'], ['Silver', SILVER, INK], ['Silver light', SILVER_L, INK], ['White', '#FFFFFF', INK]];

const html = `<!doctype html><meta charset="utf-8"><style>${fontsCss()}
@page{size:1920px 1240px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:${tok('sand-400')}}
body{width:1920px;padding:44px 48px 48px;font:16px/1.45 'Source Sans 3',sans-serif;color:${INK};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.top{display:flex;justify-content:space-between;align-items:center;height:40px;margin-bottom:20px;font-weight:600;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:${STEEL}}
.top .l{display:flex;align-items:center;gap:18px}.top .l svg{height:22px}
.grid{display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:420px 340px 340px;gap:16px}
.t{border-radius:22px;overflow:hidden;position:relative;background:#fff;display:flex;align-items:center;justify-content:center}
.cap{position:absolute;left:26px;top:22px;font-weight:600;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#8a9099;z-index:3}
.dark .cap,.ph .cap{color:rgba(255,255,255,.55)}
.wave{position:absolute;inset:0;width:100%;height:100%}
/* 1 logo */
.logo-t{grid-column:1/8;grid-row:1}
.logo-t .big{width:58%}
/* 2 night */
.night-t{grid-column:8/13;grid-row:1;background:${NIGHT}}
.night-t .lg{width:52%;position:relative;z-index:2;margin-bottom:60px}
/* 3 colours */
.col-t{grid-column:1/7;grid-row:2;display:grid;grid-template-columns:repeat(6,1fr);background:none;gap:0}
.col-t .sw{height:100%;display:flex;flex-direction:column;justify-content:flex-end;padding:22px 18px;font-size:13px}
.col-t .sw b{font-weight:600;font-size:15px;display:block;margin-bottom:2px}
.col-t .sw span{opacity:.8;letter-spacing:.03em}
/* 4 type */
.type-t{grid-column:7/10;grid-row:2;flex-direction:column;align-items:flex-start;justify-content:flex-end;padding:26px 30px 28px}
.type-t .row{display:flex;align-items:flex-end;gap:26px;width:100%}
.aa{font-size:118px;line-height:.86}
.aa.serif{font-family:'Newsreader';font-weight:300}
.aa.sans{font-family:'Source Sans 3';font-weight:600;font-size:96px}
.fn{font-size:13px;color:${STEEL};margin-top:14px;display:flex;justify-content:space-between;width:100%}
.fn b{color:${INK};font-weight:600;display:block;font-size:14px}
/* 5 icon */
.icon-t{grid-column:10/13;grid-row:2;background:${SILVER};gap:26px}
.app{width:132px;height:132px;border-radius:30px;background:${INK};display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px -18px rgba(20,22,26,.55)}
.app svg{width:58%;margin-left:4%}
.av{width:96px;height:96px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 30px -16px rgba(20,22,26,.45)}
.av svg{width:52%;margin-left:5%}
/* 6 photo */
.ph{grid-column:1/4;grid-row:3;background:url(${hero}) 8% 40%/220% auto}
.ph::before{content:'';position:absolute;inset:0;background:radial-gradient(70% 60% at 50% 50%,rgba(9,12,18,.62),rgba(9,12,18,.38))}
.ph svg{width:62%;position:relative;z-index:2}
/* 7 headline */
.head-t{grid-column:4/7;grid-row:3;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:58px 32px 30px}
.head-t h2{font:300 34px/1.12 'Newsreader',serif;letter-spacing:-.005em}
.ticks{list-style:none;font-size:14.5px;color:#3d424a;margin:16px 0 0}
.ticks li{padding-left:24px;position:relative;margin-bottom:4px}
.ticks li::before{content:'';position:absolute;left:2px;top:6px;width:11px;height:6px;border-left:1.7px solid ${INK};border-bottom:1.7px solid ${INK};transform:rotate(-45deg)}
.btns{display:flex;gap:10px}
.b{font-weight:600;font-size:14px;border-radius:99px;padding:11px 20px;white-space:nowrap}
.b.s{background:${INK};color:#fff}.b.o{border:1.5px solid ${INK}}
/* 8 website */
.web-t{grid-column:7/11;grid-row:3;background:${SILVER};padding:46px 34px 0;align-items:flex-end}
.browser{width:100%;height:100%;border-radius:12px 12px 0 0;overflow:hidden;background:#fff;box-shadow:0 20px 50px -20px rgba(20,22,26,.5);display:flex;flex-direction:column}
.bar{height:26px;background:#f4f5f7;display:flex;align-items:center;gap:7px;padding-left:12px;flex:none}
.bar i{width:9px;height:9px;border-radius:50%;background:#d5d8dd}
.bar span{margin-left:16px;background:#fff;border-radius:6px;font-size:10.5px;color:#8a9099;padding:2px 60px 2px 10px}
.browser img{width:100%;flex:1;object-fit:cover;object-position:top;display:block;min-height:0}
/* 9 cards */
.card-t{grid-column:11/13;grid-row:3;background:${INK}}
.card-t .cap{color:rgba(255,255,255,.55)}
.bc{position:absolute;width:210px;height:136px;border-radius:7px;display:flex;align-items:center;justify-content:center}
.bc.f{background:#fff;left:20px;top:168px;transform:rotate(-8deg);box-shadow:0 22px 40px -16px rgba(0,0,0,.7);z-index:2}
.bc.f svg{width:56%}
.bc.b{background:${NIGHT};left:62px;top:58px;transform:rotate(5deg);border:1px solid rgba(255,255,255,.1);align-items:flex-start;justify-content:flex-start;padding:16px 18px;color:#fff;font-size:9px;line-height:1.5;box-shadow:0 22px 40px -16px rgba(0,0,0,.7)}
.bc.b svg{position:absolute;right:16px;bottom:16px;width:24px}
.bc.b b{font:400 12px 'Newsreader',serif;display:block}
.bc.b span{opacity:.6}
</style>
<div class="top"><div class="l">${logo(INK)}<span>Brand identity</span></div><span>tyll.ai</span></div>
<div class="grid">
  <div class="t logo-t"><span class="cap">Logo</span>${logo(INK, 'big')}</div>
  <div class="t night-t dark"><span class="cap">On night</span>${waveSvg(NIGHT, { id: 'nw' })}${logo('#fff', 'lg')}</div>
  <div class="t col-t">${swatches.map(([n, h, fg]) => `<div class="sw" style="background:${h};color:${fg}"><b>${n}</b><span>${h}</span></div>`).join('')}</div>
  <div class="t type-t"><span class="cap">Typography</span>
    <div class="row"><span class="aa serif">Aa</span><span class="aa sans">Aa</span></div>
    <div class="fn"><div><b>Newsreader Light</b>Headlines</div><div><b>Source Sans 3</b>Text and buttons</div></div></div>
  <div class="t icon-t"><span class="cap">Icon</span><div class="app">${check('#fff')}</div><div class="av">${check(INK)}</div></div>
  <div class="t ph"><span class="cap">On photography</span>${logo('#fff')}</div>
  <div class="t head-t"><span class="cap">Voice</span><div><h2>Know what your hotel lost last night.</h2>
    <ul class="ticks"><li>Every tab, receipt and invoice checked</li><li>Know where your stock goes</li><li>One order list every morning</li></ul></div>
    <div class="btns"><span class="b s">Book a demo →</span><span class="b o">Try the demo →</span></div></div>
  <div class="t web-t"><span class="cap">Website</span><div class="browser"><div class="bar"><i></i><i></i><i></i><span>tyll.ai</span></div><img src="${site}"></div></div>
  <div class="t card-t"><span class="cap">Stationery</span><div class="bc b">${check('#fff')}<div><b>First Last</b><span>Role</span><br>info@tyll.ai · tyll.ai</div></div><div class="bc f">${logo(INK)}</div></div>
</div>`;

await page.setViewport({ width: 1920, height: 1240, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const h = await page.evaluate(() => document.body.scrollHeight);
await page.screenshot({ path: R('brand/tyll-brand-board.png'), clip: { x: 0, y: 0, width: 1920, height: h } });
writeFileSync(R('brand/tyll-brand-board.pdf'), await page.pdf({ width: '1920px', height: `${h}px`, printBackground: true, pageRanges: '1' }));
await browser.close();
console.log(`wrote brand/tyll-brand-board.png (3840 x ${h * 2}) and brand/tyll-brand-board.pdf`);
