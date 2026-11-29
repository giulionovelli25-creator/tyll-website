// Puts a solution page together (29 Nov 2026): the page's own copy (src/content/solution-pages/<key>.ts) and the facts
// the demo's films show (src/content/solutions-*.ts) become the typed props of src/components/pages/SolutionTemplate.astro,
// in one language. Nothing here is new copy: figures, lines, features and FAQ answers come from where they already are.
import type { Locale, SolutionKey } from '../../i18n/routes';
import { t as dict, href } from '../../i18n';
import { solutions, sectionOf, moreKeys } from '../solutions';
import { solutionSeo } from '../seo';
import { mainPages } from '../next-pages';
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

export const pageSources: Record<SolutionKey, PageSource> = { stock, expiry, waste, forecasting, auto, deliveries, takes, pour, finance, revenue, suppliers };

/** A FAQ answer as plain text: inline links ({book:…}, {home:…}) keep their words, placeholders go */
const plain = (s: string) => s.replace(/\{\w+:([^}]*)\}/g, '$1').replace(/\{\w+\}\s*/g, '').trim();

export function buildSolutionPage(key: SolutionKey, lang: Locale): SolutionPageProps {
  const d = dict(lang);
  const s = solutions[key];
  const src = pageSources[key];
  const name = s.name[lang];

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

  // the features: the four shown as cards, then every one of them behind "See every feature"
  const rows = s.rows ?? [];
  const features = src.features.flatMap((f) => {
    const row = rows.find((r) => r.id === f.id);
    if (!row) return [];
    return [{ id: row.id, title: (f.title ?? row.name)[lang], line: (f.line ?? row.line)[lang], chip: f.chip?.[lang] }];
  });
  const allFeatures = rows.map((r) => ({ id: r.id, title: r.name[lang], line: r.line[lang], points: r.points.map((p) => p[lang]) }));
  const allPoints = s.more.flatMap((m) => m.points.map((p) => p[lang]));

  // what changes with Tyll: the page's own lines, paired by meaning
  const comparisonRows = src.comparison.map((row) => ({
    label: row.label[lang],
    without: (row.without ?? s.compare.without[row.pair![0]])[lang],
    with: (row.with ?? s.compare.with[row.pair![1]])[lang],
  }));

  // More in the same section: its other pages, then the Solutions page and How it works, three in all
  const section = sectionOf(key);
  const others = (section ? section.keys : moreKeys).filter((k) => k !== key);
  const main = mainPages(lang);
  const items = [
    ...others.map((k) => ({ url: href(k, lang), name: solutions[k].name[lang], line: solutions[k].headline[lang], photo: solutions[k].photo, focus: solutions[k].photoFocus })),
    ...main.filter((m) => m.key === 'solutions' || m.key === 'how').map((m) => ({ url: m.url, name: m.name, line: m.line, photo: m.photo, focus: m.focus })),
  ]
    // never the same photograph twice in the row (Predictions and the Solutions page share one)
    .filter((it, i, all) => all.findIndex((o) => o.photo.src === it.photo.src) === i)
    .slice(0, 3);
  const relatedTitle = section ? d.solutionPage.inSection.replace('{name}', section.name[lang]) : d.solutionPage.moreInTyll.title;

  const seo = solutionSeo[key]?.[lang];
  const route = demoRoutes[key];
  return {
    key,
    name,
    icon: s.icon,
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
    example: { figure: s.detail.figure[lang], label: s.detail.label[lang], rows: s.detail.rows.map((r) => ({ k: r.k[lang], v: r.v[lang] })) },
    features,
    allFeatures,
    allPoints,
    faq,
    related: { title: relatedTitle, items },
  };
}
