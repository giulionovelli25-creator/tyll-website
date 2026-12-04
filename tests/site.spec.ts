// The site's browser tests (20 Nov 2026; round 4, 24 Nov 2026; round 5, 25 Nov 2026, with tests/round5.spec.ts). Run
// against the dev server: `npx playwright test` (config in playwright.config.ts: Chromium and WebKit at 390 × 844,
// 768 × 1024, 1280 × 720, 1440 × 900 and 1920 × 1080). Whole-site
// sweeps that do not depend on the window (every link, every page's language switch) run once per browser at 1280 px;
// everything that a visitor sees or clicks runs in all ten. Strings come from the site's own language files and
// content, so a changed word never breaks a test.
import fs from 'node:fs';
import { test, expect, type Page, type ConsoleMessage } from '@playwright/test';
import { pages, locales, solutionKeys, featureKeys, holds, legacy, redirectsIn, type Locale, type PageKey } from '../src/i18n/routes';
import { dict } from '../src/i18n';
import { about } from '../src/content/about';
import * as home from '../src/content/home-page';
import * as home2 from '../src/content/home2';
import type { Solution } from '../src/content/solutions';
import type { SustainabilityCopy } from '../src/content/sustainability';

// The content as data, written by tests/global-setup.ts (the content files import photographs)
const content = JSON.parse(fs.readFileSync('tests/tmp/content.json', 'utf8')) as {
  solutions: Record<(typeof featureKeys)[number], Solution>;
  sections: { id: string; name: Record<Locale, string>; keys: (typeof featureKeys)[number][] }[];
  moreKeys: (typeof featureKeys)[number][];
  solutionPages: Record<(typeof solutionKeys)[number], { name: Record<Locale, string>; menu: Record<Locale, string> }>;
  sustainability: Record<Locale, SustainabilityCopy>;
};
const { solutions, solutionPages, sustainability } = content;

const width = (p: { project: { metadata: { width?: number } } }) => p.project.metadata.width ?? 1280;
const desktop = (info: Parameters<Parameters<typeof test>[1]>[1]) => width(info) >= 1240;
const sweep = (info: Parameters<Parameters<typeof test>[1]>[1]) => width(info) === 1280;
const height = (p: { project: { metadata: { height?: number } } }) => p.project.metadata.height ?? 900;
/** Words that must not appear anywhere any more (round 4): renamed or rewritten */
const gone = ['Money Back List', 'Bill and cash checks', 'Coming next', 'Tyll never sends', 'Usually nobody stands out', 'Rückholliste', 'Lista recuperi', 'قائمة استرداد الأموال', 'Rechnungs- und Bargeldprüfung', 'Controlli su conti e contanti', 'تدقيق الفواتير والنقد'];
const allPages = Object.keys(pages) as PageKey[];
const DEMO = 'https://demo.tyll.ai/';

/** Visible text of the page, without hidden elements */
const visibleText = (page: Page) => page.evaluate(() => document.body.innerText);

/** Collects console errors and failed requests to this site while a page loads */
const watch = (page: Page) => {
  const problems: string[] = [];
  page.on('console', (m: ConsoleMessage) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`page: ${e.message}`));
  page.on('requestfailed', (r) => {
    const err = r.failure()?.errorText ?? '';
    // A film or picture the browser stops loading on purpose (preload, leaving the page) is not a failure
    if (/ABORTED|cancelled|Load request cancelled/i.test(err)) return;
    problems.push(`failed: ${r.url()} ${err}`);
  });
  page.on('response', (r) => {
    if (r.url().startsWith('http://localhost:4321') && r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`);
  });
  return problems;
};

// ── 1 and 9. Every internal link answers 200, no link to a removed place, no console errors or failed requests ──
test.describe('every page', () => {
  test('internal links answer 200, anchors exist, nothing links to removed places', async ({ page, request }, info) => {
    test.skip(!sweep(info), 'runs once per browser');
    test.setTimeout(600_000);
    const seen = new Map<string, Set<string>>();
    for (const key of allPages)
      for (const lang of locales) {
        const url = pages[key][lang];
        const res = await request.get(url);
        expect(res.status(), url).toBe(200);
        const html = await res.text();
        for (const m of html.matchAll(/href="([^"]+)"/g)) {
          const h = m[1];
          if (!h.startsWith('/') || h.startsWith('//')) continue;
          expect(h, `${url} links to ${h}`).not.toMatch(/#report(?!s)|#sustainability|\/guides\/|\/ratgeber\//);
          const [path, hash] = h.split('#');
          if (!seen.has(path)) seen.set(path, new Set());
          if (hash) seen.get(path)!.add(hash);
        }
      }
    for (const [path, hashes] of seen) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      if (hashes.size && res.headers()['content-type']?.includes('html')) {
        const html = await res.text();
        for (const id of hashes) expect(html, `${path}#${id}`).toContain(`id="${id}"`);
      }
    }
  });

  test('no console errors or failed requests, Arabic is right to left, no English on other languages', async ({ page }, info) => {
    test.skip(!sweep(info), 'runs once per browser');
    test.setTimeout(900_000);
    const english = ['Book a demo', 'Watch it work', 'Coming next', 'Try the demo', 'All solutions', 'How it works', 'Sustainability', 'Solutions', 'Read more'];
    for (const key of allPages)
      for (const lang of locales) {
        const problems = watch(page);
        await page.goto(pages[key][lang], { waitUntil: 'load' });
        await page.waitForTimeout(400);
        expect(problems, `${pages[key][lang]}`).toEqual([]);
        page.removeAllListeners('console');
        page.removeAllListeners('pageerror');
        page.removeAllListeners('requestfailed');
        page.removeAllListeners('response');
        const dir = await page.getAttribute('html', 'dir');
        expect(dir, pages[key][lang]).toBe(lang === 'ar' ? 'rtl' : 'ltr');
        const text = await visibleText(page);
        for (const g of gone) expect(text, `${pages[key][lang]} still says "${g}"`).not.toContain(g);
        if (lang !== 'en') for (const w of english) expect(text, `${pages[key][lang]} shows English "${w}"`).not.toContain(w);
      }
  });
});

// ── 2. The header ──
for (const lang of locales) {
  test.describe(`header ${lang}`, () => {
    test('holds exactly Solutions, How it works, Sustainability, Security, About us, languages and Book a demo', async ({ page }, info) => {
      // 25 Nov 2026, the owner after round 5: the bar as before; Hotel groups only in the footer, no Try the demo.
      // 29 Nov 2026, the owner: Security in the bar too
      const d = dict[lang];
      await page.goto(pages.solutions[lang]);
      const header = page.locator('#site-header');
      const bar = header.locator('.header__bar');
      const book = bar.locator('.header__book');
      await expect(book).toBeVisible();
      await expect(book).toHaveText(d.cta.book);
      await expect(header.locator('.header__logo')).toBeVisible();
      if (desktop(info)) {
        // (2 Dec 2026) the logo in the middle: three links on the start side, Security, About us, the languages and Book
        // a demo on the end side
        const nav = bar.locator('.header__nav > :visible, .header__link--end:visible');
        await expect(nav).toHaveCount(5);
        expect((await nav.allInnerTexts()).map((x) => x.trim())).toEqual([d.nav.solutions, d.nav.how, d.nav.sustainability, d.nav.security, d.nav.about]);
        await expect(nav.nth(4)).toHaveAttribute('href', pages.about[lang]);
        await expect(nav.nth(3)).toHaveAttribute('href', pages.security[lang]);
        await expect(nav.nth(2)).toHaveAttribute('href', pages.sustainability[lang]);
        await expect(bar.locator('[data-langdrop]')).toBeVisible();
        await expect(bar.locator('.header__end > :visible')).toHaveCount(4);
        // the logo sits in the middle of the bar
        const logo = (await bar.locator('.header__logo').boundingBox())!;
        expect(Math.abs(logo.x + logo.width / 2 - width(info) / 2)).toBeLessThan(4);
        for (const el of await nav.all()) expect(await el.evaluate((e) => e.getClientRects().length), await el.innerText()).toBe(1);
      } else {
        await bar.locator('.header__burger').click();
        const menu = header.locator('#mobile-menu');
        await expect(menu).toBeVisible();
        const order = await menu.locator('nav > :visible').evaluateAll((els) => els.map((e) => e.className.split(' ')[0]));
        expect(order).toEqual(['mobile-menu__group', 'mobile-menu__how', 'mobile-menu__how', 'mobile-menu__how', 'mobile-menu__how', 'lang', 'mobile-menu__actions']);
      }
      // FAQ and Hotel groups live in the footer; the header never links to the demo
      expect(await bar.innerText()).not.toContain(d.nav.faqShort);
      expect(await bar.locator(`a[href="${pages.faq[lang]}"], a[href="${pages.groups[lang]}"]`).count()).toBe(0);
      expect(await header.locator('a[href*="#report"], a[href*="#sustainability"], a[href*="demo.tyll.ai"]').count()).toBe(0);
      await expect(page.locator(`.footer a[href="${pages.groups[lang]}"]`)).toHaveCount(1);
    });

    // ── 4. The Solutions menu, desktop and phone ──
    test('Solutions menu opens, closes and leads to every section and page', async ({ page, request }, info) => {
      await page.goto(pages.how[lang]);
      if (desktop(info)) {
        const trigger = page.locator('#solutions-trigger');
        const panel = page.locator('#solutions-panel');
        await trigger.click();
        await expect(panel).toBeVisible();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        await page.keyboard.press('Escape');
        await expect(panel).toBeHidden();
        await expect(trigger).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(panel).toBeVisible();
        await page.mouse.click(5, 600);
        await expect(panel).toBeHidden();
        await trigger.focus();
        await page.keyboard.press('Space');
        await expect(panel).toBeVisible();
        await panel.locator('a').first().focus();
        await page.keyboard.press('Escape');
        await expect(trigger).toBeFocused();
        await trigger.click();
        // the four solution pages (30 Nov 2026), each with its icon, then All solutions and the FAQ
        await expect(panel.locator('.panel__part')).toHaveCount(4);
        await expect(panel.locator('[data-solution] .panel__icon svg')).toHaveCount(4);
        await expect(panel.locator('a')).toHaveCount(6);
        const names = await panel.locator('[data-solution] .panel__name').allInnerTexts();
        expect(names.map((x) => x.trim())).toEqual(solutionKeys.map((k) => solutionPages[k].name[lang]));
        // FAQ at the bottom right of the menu (back on 26 Nov 2026)
        await expect(panel.locator('.panel__faq')).toHaveAttribute('href', pages.faq[lang]);
        for (const href of await panel.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) expect((await request.get(href)).status(), href).toBe(200);
        await panel.locator('.panel__all').click();
        await expect(page).toHaveURL(new RegExp(`${pages.solutions[lang]}$`));
      } else {
        await page.locator('.header__burger').click();
        const menu = page.locator('#mobile-menu');
        await expect(menu.locator('[data-solution]')).toHaveCount(4);
        await expect(menu.locator('[data-solution] svg')).toHaveCount(4);
        for (const href of await menu.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) expect((await request.get(href)).status(), href).toBe(200);
        await page.keyboard.press('Escape');
        await expect(menu).toBeHidden();
        await expect(page.locator('.header__burger')).toBeFocused();
      }
    });

    // ── 3. The way into the demo: not on the homepage since 29 Nov 2026 (the owner: "nothing to do with the demo"), but
    //       in the closing band of the solution pages, in this language, in a new tab ──
    test('Watch it work is off the homepage and opens the demo in this language from a solution page', async ({ page }) => {
      await page.goto(pages.home[lang]);
      const watchLabel = dict[lang].hero.watch;
      await expect(page.locator('a', { hasText: watchLabel })).toHaveCount(0);
      await expect(page.locator('a[href*="demo.tyll.ai"]')).toHaveCount(0);
      await page.goto(pages.finance[lang]);
      // the hero's "Try this in the demo" and the close's "Try it in the demo" (solution template, 29 Nov 2026)
      for (const sel of ['.sh__try', '.cta__try']) {
        const link = page.locator(sel);
        await expect(link).toHaveCount(1);
        expect(await link.getAttribute('href')).toMatch(new RegExp(`^${DEMO.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
        await expect(link).toHaveAttribute('target', '_blank');
      }
      // every demo link on the page opens in a new tab, in this language
      for (const a of await page.locator('a[href*="demo.tyll.ai"]').all()) {
        await expect(a).toHaveAttribute('target', '_blank');
        expect(await a.getAttribute('href')).toContain(`lang=${lang}`);
      }
    });
  });
}

// ── 5. The language switch leads to the same page in the other language ──
test('language switch maps every page, including the new ones', async ({ request }, info) => {
  test.skip(!sweep(info), 'runs once per browser');
  test.setTimeout(300_000);
  for (const key of allPages)
    for (const lang of locales) {
      const html = await (await request.get(pages[key][lang])).text();
      for (const other of locales) {
        const re = new RegExp(`<a href="${pages[key][other].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" hreflang="${other}"`);
        expect(html, `${pages[key][lang]} → ${other}`).toMatch(re);
      }
    }
});

for (const lang of locales)
  test(`language switch works by click (${lang})`, async ({ page }, info) => {
    const other = lang === 'en' ? 'de' : 'en';
    await page.goto(pages.finance[lang]);
    if (desktop(info)) {
      await page.locator('[data-langdrop] summary').click();
      await page.locator(`[data-langdrop] a[hreflang="${other}"]`).click();
    } else {
      await page.locator('.header__burger').click();
      await page.locator(`#mobile-menu a[hreflang="${other}"]`).click();
    }
    await expect(page).toHaveURL(new RegExp(`${pages.finance[other]}$`));
  });

// ── 6. Every solution page's film loads, plays and pauses; with reduced motion nothing plays ──
for (const lang of locales)
  test.describe(`films ${lang}`, () => {
    for (const key of solutionKeys)
      test(`${key} film plays and pauses`, async ({ page }, info) => {
        test.skip(width(info) === 768, 'the 768 px window shows the same desk film as 1280');
        await page.goto(pages[key][lang]);
        const video = page.locator('[data-sf] video');
        await video.scrollIntoViewIfNeeded();
        await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState), { timeout: 20_000 }).toBeGreaterThanOrEqual(2);
        const src = await video.evaluate((v: HTMLVideoElement) => v.currentSrc);
        // the demo is desktop only: phones get the desktop recording too
        expect(src).toContain(`/media/film/${lang}/${key}-desk.mp4`);
        await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 10_000 }).toBeGreaterThan(0.3);
        const toggle = page.locator('[data-sf] .sf__toggle');
        await toggle.click();
        await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
        // an icon only button, so its name says what it does next
        await expect(toggle).toHaveAttribute('aria-label', /.+/);
        await expect(page.locator('[data-sf]')).toHaveClass(/is-paused/);
      });
  });

test.describe('films with reduced motion', () => {
  test.use({ colorScheme: 'light', reducedMotion: 'reduce' });
  for (const lang of locales)
    test(`nothing plays and the poster shows (${lang})`, async ({ page }, info) => {
      await page.goto(pages.finance[lang]);
      const video = page.locator('[data-sf] video');
      await video.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1500);
      expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
      const poster = await video.getAttribute('poster');
      expect(poster).toContain(`/media/film/${lang}/finance-desk.jpg`);
    });
});

// ── 7. The sustainability page: see tests/round5.spec.ts ──

// ── 8. The homepage's story, number carousel and free report form ──
for (const lang of locales)
  test.describe(`homepage ${lang}`, () => {
    // 2 Dec 2026: rebuilt from the owner's approved draft (Aman and Rosewood restraint, Nory and Supy's clarity)
    test('the parts, their words and links; no demo content', async ({ page }) => {
      await page.goto(pages.home[lang]);
      // 4 Dec 2026, "less is more": the white opening, the systems, the problem as one chart, one solution, three
      // questions, the closing section
      const order = await page.locator('[data-home2] > section').evaluateAll((els) => els.map((e) => e.className.split(' ')[0]));
      expect(order).toEqual(['hero', 'sys', 'prob', 'sol', 'short', 'qa']);
      // the opening: the headline in two lines, the line saying what Tyll is, Book a demo and See how it works
      for (let i = 0; i < 2; i++) await expect(page.locator('.hero h1 .ln').nth(i)).toHaveText(home2.hero.lines[lang][i]);
      await expect(page.locator('.hero__sub')).toHaveText(home2.hero.sub[lang]);
      await expect(page.locator('.hero .btn')).toHaveAttribute('href', pages.book[lang]);
      await expect(page.locator('.hero__ctas .link')).toHaveAttribute('href', '#platform');
      const img = page.locator('.frame--hero img');
      await expect(img).toHaveAttribute('fetchpriority', 'high');
      expect(await img.evaluate((i: HTMLImageElement) => i.currentSrc)).toMatch(/home2-kitchen/);
      // the systems, twice for the loop, in their makers' colours
      const n = await page.locator('.mq li').count();
      expect(n % 2).toBe(0);
      await expect(page.locator('.mq li').nth(n / 2)).toHaveAttribute('aria-hidden', 'true');
      // the problem: one sentence, 100 kg with the 18 thrown away marked, WRAP as the source
      await expect(page.locator('.prob')).toHaveAttribute('id', 'platform');
      await expect(page.locator('.prob h2')).toHaveText(home2.lean.prob.title[lang]);
      await expect(page.locator('.kg__bars i')).toHaveCount(100);
      await expect(page.locator('.kg__bars .is-bin')).toHaveCount(18);
      await expect(page.locator('.prob__src a')).toHaveAttribute('href', /wrap\.ngo/);
      // one solution: purchasing and stock, the egg tray with Tyll's note (counts only, no money), the way to both pages
      await expect(page.locator('.sol h2')).toHaveText(home2.lean.sol.title[lang]);
      await expect(page.locator('.sol .egg')).toHaveCount(12);
      await expect(page.locator('.sol .art__left')).toHaveText(home2.lean.sol.left[lang]);
      expect(await page.locator('.sol .art__card').innerText()).not.toMatch(/€/);
      const go = await page.locator('.sol__go a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
      expect(go).toEqual([pages.book[lang], pages.forecasting[lang], pages.stock[lang]]);
      await page.locator('[data-sol]').evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await expect(page.locator('.sol .art__card')).toHaveCSS('opacity', '1', { timeout: 6000 });
      // no scrolling cards, figures, statement or steps any more
      await expect(page.locator('.plat, .pc__grid, .res, .st, .how')).toHaveCount(0);
      // (4 Dec 2026) the quiet subsection right above the questions: label, an h3, two lines, the sourced figure in a new tab
      await expect(page.locator('.short h3')).toHaveText(home2.shortage.title[lang]);
      await expect(page.locator('.short a')).toHaveCount(1);
      await expect(page.locator('.short a')).toHaveAttribute('href', home2.shortage.url);
      await expect(page.locator('.short a')).toHaveAttribute('target', '_blank');
      await expect(page.locator('.short img, .short ul, .short .btn')).toHaveCount(0);
      await expect(page.locator('.staff')).toHaveCount(0);
      // questions before you book: three, all open, and a direct line by email
      await expect(page.locator('.qa__item')).toHaveCount(3);
      await expect(page.locator('.qa__item[open]')).toHaveCount(3);
      await expect(page.locator('.ask a')).toHaveAttribute('href', /^mailto:/);
      // the closing section: Book a demo, the faces in the corner, the free report behind its link
      const fin = page.locator('.fin');
      await expect(fin.locator('.fin__book')).toHaveAttribute('href', pages.book[lang]);
      await expect(fin.locator('.fin__faces img')).toHaveCount(4);
      await fin.locator('[data-fin-report]').click();
      await expect(fin.locator('input[name="name"]')).toBeFocused();
      // no demo content, no money in the examples, no bottles or jars
      expect(await page.locator('main').innerText()).not.toMatch(/11[.,]228|Lumière|Mercado|Azulejo|Wagyu|Coca-Cola|[Dd]emo hotel|€/);
      const srcs = await page.evaluate(() => [...document.querySelectorAll('main img')].map((i) => (i as HTMLImageElement).src));
      expect(srcs.some((s) => /kitchen-1920|kitchen-1280|jars|stock-shelf/.test(s))).toBe(false);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });

    test('under reduced motion everything stands, finished', async ({ browser }) => {
      const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
      const still = await ctx.newPage();
      await still.goto(pages.home[lang]);
      await expect(still.locator('[data-home2]')).not.toHaveClass(/is-armed/);
      await expect(still.locator('.hero h1 .ln').first()).toHaveCSS('opacity', '1');
      await expect(still.locator('.live li').first()).toHaveCSS('opacity', '1');
      await expect(still.locator('.kg__bars .is-bin').first()).toHaveCSS('transform', 'none');
      await expect(still.locator('.sol .art__card')).toHaveCSS('opacity', '1');
      expect(await still.locator('.mq').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
      await ctx.close();
    });
  });

for (const lang of locales)
  test(`old addresses open the right page and entry; four solution pages (${lang})`, async ({ page, request }, info) => {
    test.skip(!sweep(info), 'runs once per browser');
    test.setTimeout(120_000);
    expect(redirectsIn(lang).length).toBe(Object.keys(legacy).length + featureKeys.length);
    for (const r of redirectsIn(lang)) {
      await page.goto(r.from);
      await expect(page, r.from).toHaveURL(new RegExp(`${r.to.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
      const anchor = r.to.split('#')[1];
      if (anchor) {
        await expect(page.locator('#every-feature'), r.from).toHaveAttribute('open', '');
        await expect(page.locator(`#${anchor} details`), r.from).toHaveAttribute('open', '');
        await expect(page.locator(`#${anchor} .every__points`), r.from).toBeVisible();
      } else await expect(page.locator('.sh__title'), r.from).toBeVisible();
    }
    for (const k of solutionKeys) {
      const html = await (await request.get(pages[k][lang])).text();
      expect(html).toContain('id="sol-title"');
      expect(html).not.toContain('http-equiv="refresh"');
    }
  });

// Every film and clip exists in every language, with its poster
test('every film and row clip exists in all four languages, with a poster', async ({}, info) => {
  test.skip(!sweep(info), 'runs once per browser');
  const clips = [...solutionKeys, ...solutionKeys.flatMap((k) => (solutions[k].rows ?? []).map((r) => r.film).filter(Boolean) as string[])];
  for (const lang of locales)
    for (const c of new Set(clips))
      for (const mode of ['desk'])
        for (const ext of ['mp4', 'jpg']) {
          const f = `public/media/film/${lang}/${c}-${mode}.${ext}`;
          expect(fs.existsSync(f), f).toBe(true);
          if (ext === 'mp4') expect(fs.statSync(f).size, `${f} under about 3 MB`).toBeLessThan(3.2 * 1024 * 1024);
        }
});

// The demo is desktop only (the owner, 24 Nov 2026): no page ever shows or loads it in a phone layout
test('no page shows the demo in a phone layout', async ({ request }, info) => {
  test.skip(!sweep(info), 'runs once per browser');
  for (const key of allPages)
    for (const lang of locales) {
      const html = await (await request.get(pages[key][lang])).text();
      expect(html, pages[key][lang]).not.toMatch(/\/media\/film\/[^"']*-phone\./);
    }
  expect(fs.readdirSync('public/media/film', { recursive: true }).filter((f) => String(f).includes('-phone.'))).toEqual([]);
});

// The solution template (29 Nov 2026): every page has the same sections, in indigo only, and nothing runs off a phone.
// How it works sits at the foot of the hero (since the same night), so What changes follows the hero.
for (const lang of locales)
  test(`solution pages: one template, its sections, no teal (${lang})`, async ({ page }, info) => {
    test.setTimeout(180_000);
    for (const k of solutionKeys) {
      await page.goto(pages[k][lang]);
      const order = await page.evaluate(() => [...document.querySelectorAll('main > section')].map((e) => e.className.split(' ')[0]));
      expect(order[0], k).toBe('sh');
      expect(order[1], k).toBe('sf');
      expect(order[2], k).toBe('chg');
      // (4 Dec 2026) no steps or questions: the page carries less
      expect(order, k).not.toContain('faq');
      expect(order.slice(-2), k).toEqual(['rel', 'cta']);
      // the hero: its chip, the question with one word in indigo, the film in its frame (since 1 Dec 2026 with nothing
      // covering its corner)
      await expect(page.locator('.sh__chip'), k).toContainText(solutionPages[k].name[lang]);
      await expect(page.locator('.sh__mark'), k).toHaveCount(1);
      await expect(page.locator('.sh__callout'), k).toHaveCount(0);
      await expect(page.locator('[data-sf] video source'), k).toHaveAttribute('src', `/media/film/${lang}/${k}-desk.mp4`);
      // three steps in the hero, three rows, the example card
      await expect(page.locator('.how__step'), k).toHaveCount(0);
      // the card's drawing
      await expect(page.locator('.excard[data-sol] .excard__art svg').first(), k).toBeVisible();
      await expect(page.locator('.cmp__row'), k).toHaveCount(3);
      // (the Waste page's card shows the week's logged waste, from its Waste and breakage feature)
      await expect(page.locator('.excard__figure'), k).toHaveText((k === 'expiry' ? solutions.waste : solutions[k]).detail.figure[lang]);
      // up to four feature cards, and every feature under its anchor
      const cards = await page.locator('.fcard').count();
      expect(cards, k).toBeGreaterThan(0);
      expect(cards, k).toBeLessThanOrEqual(4);
      // the example from the demo hotel, quietly, without a tag on every card (1 Dec 2026)
      await expect(page.locator('.fcard__demo-label'), k).toHaveCount(0);
      for (const r of solutions[k].rows ?? []) await expect(page.locator(`#${r.id}`), `${k}#${r.id}`).toHaveCount(1);
      // the features this page took in (30 Nov 2026) lead its cards, and each has its entry in the full list
      for (const [i, f] of holds[k].entries()) await expect(page.locator('.fcard__title').nth(i), `${k} card ${i}`).toHaveText(solutions[f].name[lang]);
      await expect(page.locator('.every__item--group'), k).toHaveCount(holds[k].length);
      // no id twice on the page
      const ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map((e) => e.id));
      expect(ids.filter((x, i) => ids.indexOf(x) !== i), k).toEqual([]);
      // three related cards; the close with Book a demo
      await expect(page.locator('.rcard'), k).toHaveCount(3);
      await expect(page.locator('.cta__book'), k).toHaveAttribute('href', pages.book[lang]);
      // no teal or green anywhere in the page
      const teal = await page.evaluate(() => {
        const hit: string[] = [];
        for (const el of document.querySelectorAll('main *')) {
          const cs = getComputedStyle(el);
          for (const prop of ['color', 'backgroundColor', 'borderTopColor', 'fill', 'stroke'] as const)
            if (/rgb\((15, 94, 88|10, 64, 60|225, 238, 236|11, 52, 49|15, 118, 110)\)/.test(String(cs[prop]))) hit.push(el.className);
        }
        return hit;
      });
      expect(teal, k).toEqual([]);
      // nothing runs off the page sideways
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${k} at ${width(info)}`).toBeLessThanOrEqual(0);
    }
  });

// The first screen (30 Nov 2026, the owner): the question, the film and How it works fit in one screen on laptops and
// desktops, from a 1280 x 720 laptop up, in every language
for (const lang of locales)
  test(`solution pages: the words, then the film fits one screen (${lang})`, async ({ page }, info) => {
    test.skip(!desktop(info), 'laptops and desktops');
    for (const [w, h] of [[1280, 720], [1440, 900], [1920, 1080]]) {
      await page.setViewportSize({ width: w, height: h });
      for (const k of solutionKeys) {
        await page.goto(pages[k][lang]);
        await page.evaluate(() => document.fonts.ready);
        // the words alone on the first screen, the film below them
        const filmTop = await page.locator('[data-sf]').evaluate((e) => e.getBoundingClientRect().top);
        expect(filmTop, `${k} at ${w} x ${h}`).toBeGreaterThan(h * 0.6);
        // scrolled to, the whole film fits under the header
        await page.locator('#film').evaluate((e) => e.scrollIntoView({ block: 'center' }));
        const r = await page.locator('[data-sf]').evaluate((e) => e.getBoundingClientRect().toJSON());
        expect(r.height, `${k} at ${w} x ${h}`).toBeLessThanOrEqual(h - 64);
      }
    }
  });

// "See every feature": its button opens the full list, and an address with a feature's #id opens that feature
for (const lang of locales)
  test(`every feature opens from its link and from its address (${lang})`, async ({ page }) => {
    await page.goto(pages.finance[lang]);
    await expect(page.locator('#every-feature')).not.toHaveAttribute('open', '');
    await page.locator('#every-feature > summary').click();
    await expect(page.locator('#every-feature')).toHaveAttribute('open', '');
    await page.goto(pages.stock[lang] + '#margin');
    await expect(page.locator('#every-feature')).toHaveAttribute('open', '');
    await expect(page.locator('#margin details')).toHaveAttribute('open', '');
  });

// (1 Dec 2026) the old way is quieter than the new way, with no line drawn through it; the rows still arrive in turn,
// and under reduced motion everything shows at once
for (const lang of locales)
  test(`what changes with Tyll: the old way is not struck through (${lang})`, async ({ page, browser }) => {
    await page.goto(pages.stock[lang]);
    await expect(page.locator('.cmp__strike, .cmp s')).toHaveCount(0);
    const was = page.locator('.cmp__row').last().locator('.cmp__was');
    expect(await was.evaluate((e) => getComputedStyle(e).backgroundImage)).toBe('none');
    expect(await was.evaluate((e) => getComputedStyle(e).textDecorationLine)).toBe('none');
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: page.viewportSize()!, baseURL: new URL(page.url()).origin });
    const still = await ctx.newPage();
    await still.goto(pages.stock[lang]);
    await expect(still.locator('[data-cmp]')).not.toHaveClass(/is-armed/);
    await ctx.close();
  });

// /solutions/: the four solution pages as photo cards (30 Nov 2026; nine until then), in one row on desktop, one open
// at a time, each with a clip loaded on opening and what else its page holds; then More in Tyll and the In development line
for (const lang of locales)
  test(`solution cards open and close, with their clip; More in Tyll (${lang})`, async ({ page, request }, info) => {
    const clips: string[] = [];
    page.on('request', (r) => r.url().includes('/media/film/') && r.url().endsWith('.mp4') && clips.push(r.url()));
    await page.goto(pages.solutions[lang]);
    const btns = page.locator('.tile__btn');
    await expect(btns).toHaveCount(4);
    if (width(info) >= 1280) {
      const tops = await page.locator('.tiles').first().locator('.tile').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      expect(new Set(tops).size).toBe(1);
    }
    await page.waitForTimeout(400);
    expect(clips).toEqual([]);
    const panel = async (i: number) => page.locator(`#${await btns.nth(i).getAttribute('aria-controls')}`);
    await btns.nth(0).click();
    await expect(btns.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await expect((await panel(0)).locator('li')).toHaveCount(3);
    await expect((await panel(0)).locator('.tile__holds')).toContainText(solutions.takes.name[lang]);
    await expect((await panel(0)).locator('a')).toHaveAttribute('href', pages.stock[lang]);
    await expect.poll(() => clips.filter((u) => u.includes(`/${lang}/stock-desk.mp4`)).length).toBeGreaterThan(0);
    await btns.nth(1).click();
    await expect(btns.nth(0)).toHaveAttribute('aria-expanded', 'false');
    await expect(btns.nth(1)).toHaveAttribute('aria-expanded', 'true');
    expect(await (await panel(0)).locator('video').evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await btns.nth(1).click();
    await expect(btns.nth(1)).toHaveAttribute('aria-expanded', 'false');
    await btns.nth(2).focus();
    await page.keyboard.press('Enter');
    await expect(btns.nth(2)).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(btns.nth(2)).toHaveAttribute('aria-expanded', 'false');
    await expect(btns.nth(2)).toBeFocused();
    await expect(page.locator('.tile.is-open')).toHaveCount(0);
    const more = page.locator('#more-in-tyll a');
    await expect(more).toHaveCount(2);
    for (const href of await more.evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) expect((await request.get(href.split('#')[0])).status(), href).toBe(200);
    // (1 Dec 2026) no In development line and no folded "Also in Tyll" list: they made the page look unfinished
    await expect(page.locator('.index__soon, details.also')).toHaveCount(0);
  });

// The homepage: the hero line, the steps' order and links, and the link to Security
