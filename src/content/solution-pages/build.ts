// Puts a solution page together (29 Nov 2026): the page's own copy (src/content/solution-pages/<key>.ts) and the facts
// the demo's films show (src/content/solutions-*.ts) become the typed props of src/components/pages/SolutionTemplate.astro,
// in one language. Nothing here is new copy: figures, lines, features and FAQ answers come from where they already are.
// Since 30 Nov 2026 there are four pages, and each holds the features of the pages folded into it (`holds` in
// src/i18n/routes.ts): they lead its cards (their name, their one line and their figure from the demo) and each has its
// own entry, at its old address's anchor, in "See every feature", followed by its rows.
import type { Locale, FeatureKey, SolutionKey } from '../../i18n/routes';
import { t as dict, href, solutionKeys, holds, anchorOf } from '../../i18n';
import { solutions, solutionPages } from '../solutions';
import { solutionSeo } from '../seo';
import { demoHref, demoRoutes } from '../../config/demo';
import type { PageSource, SolutionPageProps } from './types';
import { faqShort } from './faq-short';
import { page as stock } from './stock';
import { page as expiry } from './expiry';
import { page as waste } from './waste';
import { page as forecasting } from './forecasting';
import { page as auto } from './auto';
import { page as deliveries } from './deliveries';
import { page as takes } from './takes';
import { page as pour } from './pour';
import { page as finance } from './finance';
import { page as revenue } from './revenue';
import { page as suppliers } from './suppliers';

export const pageSources: Record<FeatureKey, PageSource> = { stock, expiry, waste, forecasting, auto, deliveries, takes, pour, finance, revenue, suppliers };

/** A FAQ answer as plain text: inline links ({book:…}, {home:…}) keep their words, placeholders go */
const plain = (s: string) => s.replace(/\{\w+:([^}]*)\}/g, '$1').replace(/\{\w+\}\s*/g, '').trim();

export function buildSolutionPage(key: SolutionKey, lang: Locale): SolutionPageProps {
  const d = dict(lang);
  const s = solutions[key];
  const src = pageSources[key];
  const page = solutionPages[key];
  const name = page.name[lang];
  const held = holds[key];

  // the FAQ page's questions, by id: their short answers (faq-short.ts), else the full answer from the FAQ page
  const faqItems = d.faq.groups.flatMap((g) => g.items);
  const faq = src.faq.flatMap((f) => {
    if ('faqId' in f) {
      const short = faqShort[f.faqId];
      if (short) return [{ q: short.q[lang], a: short.a[lang] }];
      const item = faqItems.find((i) => i.id === f.faqId);
      return item ? [{ q: plain(item.q), a: plain(item.a) }] : [];
    }
    return [{ q: f.q[lang], a: f.a[lang] }];
  });

  // the cards: first the features this page took in, each with its one line and its own figure from the demo, then the
  // page's own, four in all
  const rows = s.rows ?? [];
  const heldCards = held.map((f) => {
    const h = solutions[f];
    return { id: anchorOf[f]!, title: h.name[lang], line: h.menu[lang], chip: `${h.detail.figure[lang]} ${h.detail.label[lang]}` };
  });
  const own = src.features.flatMap((f) => {
    const row = rows.find((r) => r.id === f.id);
    if (!row) return [];
    return [{ id: row.id, title: (f.title ?? row.name)[lang], line: (f.line ?? row.line)[lang], chip: f.chip?.[lang] }];
  });
  const features = [...heldCards, ...own].slice(0, 4);

  // every feature behind "See every feature": the page's own rows, then each feature it took in (at its old address's
  // anchor: its name, its line and what changes with it) followed by its rows; an id already used gets its feature's key
  const used = new Set<string>();
  const unique = (id: string, f: FeatureKey) => {
    const out = used.has(id) ? `${f}-${id}` : id;
    used.add(out);
    return out;
  };
  const rowsOf = (f: FeatureKey) =>
    (solutions[f].rows ?? []).map((r) => ({ id: unique(r.id, f), title: r.name[lang], line: r.line[lang], points: r.points.map((p) => p[lang]) }));
  const allFeatures = [
    ...rowsOf(key),
    ...held.flatMap((f) => {
      const h = solutions[f];
      return [{ id: unique(anchorOf[f]!, f), title: h.name[lang], line: h.intro[lang], points: h.compare.with.map((w) => w[lang]), group: true }, ...rowsOf(f)];
    }),
  ];
  const allPoints = [...new Set([key, ...held].flatMap((f) => solutions[f].more.flatMap((m) => m.points.map((p) => p[lang]))))];

  // what changes with Tyll: the page's own lines, paired by meaning
  const comparisonRows = src.comparison.map((row) => {
    const c = solutions[row.from ?? key].compare;
    return { label: row.label[lang], without: (row.without ?? c.without[row.pair![0]])[lang], with: (row.with ?? c.with[row.pair![1]])[lang] };
  });

  // More in Tyll: the other three solution pages, each with its photograph and question
  const items = solutionKeys
    .filter((k) => k !== key)
    .map((k) => ({ url: href(k, lang), name: solutionPages[k].name[lang], line: solutions[k].headline[lang], photo: solutions[k].photo, focus: solutions[k].photoFocus }));
  const relatedTitle = d.solutionPage.moreInTyll.title;

  const seo = solutionSeo[key]?.[lang];
  const route = demoRoutes[key];
  return {
    key,
    name,
    icon: page.icon,
    meta: { title: seo?.title ?? `${name} | Tyll`, description: seo?.description ?? `${s.headline[lang]} ${s.intro[lang]}` },
    hero: {
      headline: (src.hero?.headline ?? s.headline)[lang],
      mark: (src.hero?.mark ?? s.mark)[lang],
      line: (src.hero?.line ?? s.intro)[lang],
      tryHref: route ? demoHref(lang, route) : undefined,
      video: { src: `/media/film/${lang}/${key}-desk.mp4`, poster: `/media/film/${lang}/${key}-desk.jpg`, label: name },
      callout: { figure: (src.callout?.figure ?? s.detail.figure)[lang], label: (src.callout?.label ?? s.detail.label)[lang] },
    },
    howSteps: src.howSteps.map((x) => x[lang]),
    comparisonRows,
    // (2 Dec 2026, an independent review: the Waste page led with "€71 of brioche buns" while the same page has €1,608 a
    // week) the Waste page's card shows the waste the week logged, from its Waste and breakage feature
    example: (() => {
      const dx = key === 'expiry' ? solutions.waste.detail : s.detail;
      return { figure: dx.figure[lang], label: dx.label[lang], rows: dx.rows.map((r) => ({ k: r.k[lang], v: r.v[lang] })) };
    })(),
    features,
    allFeatures,
    allPoints,
    faq,
    related: { title: relatedTitle, items },
  };
}
