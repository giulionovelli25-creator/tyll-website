export const locales = ['en', 'de', 'ar', 'it'] as const;
export type Locale = (typeof locales)[number];

/** Every part of the product the site describes (round 4, 24 Nov 2026): the demo's nine, then Revenue and reports and
    Suppliers. Their words and figures are in src/content/solutions-*.ts, keyed by these. */
export const featureKeys = ['stock', 'expiry', 'waste', 'forecasting', 'auto', 'deliveries', 'takes', 'pour', 'finance', 'revenue', 'suppliers'] as const;
export type FeatureKey = (typeof featureKeys)[number];

/** The solution pages (30 Nov 2026, the owner: eleven pages were too many; four, one per homepage chapter): Stock,
    Purchasing, Waste and Reconciliation, each built on one of the features above and holding the others in `holds`. */
export const solutionKeys = ['stock', 'forecasting', 'expiry', 'finance'] as const;
export type SolutionKey = (typeof solutionKeys)[number];

/** What each page holds besides its own feature, in the order its cards show them */
export const holds: Record<SolutionKey, readonly FeatureKey[]> = {
  stock: ['takes'],
  forecasting: ['auto', 'deliveries', 'suppliers'],
  expiry: ['waste'],
  finance: ['pour', 'revenue'],
};
/** The page a feature lives on */
export const holderOf = (k: FeatureKey): SolutionKey =>
  (solutionKeys as readonly FeatureKey[]).includes(k) ? (k as SolutionKey) : solutionKeys.find((p) => holds[p].includes(k))!;
/** A folded feature's anchor on its page: its old English address, the same in every language */
export const anchorOf: Partial<Record<FeatureKey, string>> = {
  takes: 'stock-takes',
  auto: 'automatic-ordering',
  deliveries: 'deliveries-invoices',
  suppliers: 'suppliers',
  waste: 'log-waste',
  pour: 'pour-control',
  revenue: 'revenue',
};

/** Where the eleven pages were until 30 Nov 2026; each old address now opens the page that holds it (at its anchor) */
const before: Record<FeatureKey, Record<Locale, string>> = {
  waste: { en: '/en/solutions/log-waste/', de: '/de/loesungen/abfall-erfassen/', ar: '/ar/solutions/log-waste/', it: '/it/soluzioni/registra-sprechi/' },
  revenue: { en: '/en/solutions/revenue/', de: '/de/loesungen/umsatz/', ar: '/ar/solutions/revenue/', it: '/it/soluzioni/ricavi/' },
  stock: { en: '/en/solutions/stock-waste/', de: '/de/loesungen/lager-abfall/', ar: '/ar/solutions/stock-waste/', it: '/it/soluzioni/magazzino-sprechi/' },
  finance: { en: '/en/solutions/finance-money/', de: '/de/loesungen/finanzen/', ar: '/ar/solutions/finance-money/', it: '/it/soluzioni/finanza/' },
  forecasting: { en: '/en/solutions/forecasting-purchasing/', de: '/de/loesungen/prognose-einkauf/', ar: '/ar/solutions/forecasting-purchasing/', it: '/it/soluzioni/previsioni-acquisti/' },
  takes: { en: '/en/solutions/stock-takes/', de: '/de/loesungen/inventuren/', ar: '/ar/solutions/stock-takes/', it: '/it/soluzioni/inventari/' },
  auto: { en: '/en/solutions/automatic-ordering/', de: '/de/loesungen/automatische-bestellung/', ar: '/ar/solutions/automatic-ordering/', it: '/it/soluzioni/ordini-automatici/' },
  suppliers: { en: '/en/solutions/suppliers/', de: '/de/loesungen/lieferanten/', ar: '/ar/solutions/suppliers/', it: '/it/soluzioni/fornitori/' },
  expiry: { en: '/en/solutions/expiring-soon/', de: '/de/loesungen/laeuft-bald-ab/', ar: '/ar/solutions/expiring-soon/', it: '/it/soluzioni/in-scadenza/' },
  pour: { en: '/en/solutions/pour-control/', de: '/de/loesungen/pour-control/', ar: '/ar/solutions/pour-control/', it: '/it/soluzioni/pour-control/' },
  deliveries: { en: '/en/solutions/deliveries-invoices/', de: '/de/loesungen/lieferungen-rechnungen/', ar: '/ar/solutions/deliveries-invoices/', it: '/it/soluzioni/consegne-fatture/' },
};

// Every page and its address in each language. The language switch uses this to land on the matching page.
export const pages = {
  home: { en: '/en/', de: '/de/', ar: '/ar/', it: '/it/' },
  solutions: { en: '/en/solutions/', de: '/de/loesungen/', ar: '/ar/solutions/', it: '/it/soluzioni/' },
  how: { en: '/en/how-it-works/', de: '/de/so-funktionierts/', ar: '/ar/how-it-works/', it: '/it/come-funziona/' },
  sustainability: { en: '/en/sustainability/', de: '/de/nachhaltigkeit/', ar: '/ar/sustainability/', it: '/it/sostenibilita/' },
  // Round 5 (25 Nov 2026): our story, and how Tyll treats your data
  about: { en: '/en/about/', de: '/de/ueber-uns/', ar: '/ar/about/', it: '/it/chi-siamo/' },
  security: { en: '/en/security/', de: '/de/sicherheit/', ar: '/ar/security/', it: '/it/sicurezza/' },
  groups: { en: '/en/hotel-groups/', de: '/de/hotelgruppen/', ar: '/ar/hotel-groups/', it: '/it/gruppi-alberghieri/' },
  // the four solution pages (30 Nov 2026), named as the homepage's chapters
  stock: { en: '/en/solutions/stock/', de: '/de/loesungen/bestand/', ar: '/ar/solutions/stock/', it: '/it/soluzioni/scorte/' },
  forecasting: { en: '/en/solutions/purchasing/', de: '/de/loesungen/einkauf/', ar: '/ar/solutions/purchasing/', it: '/it/soluzioni/acquisti/' },
  expiry: { en: '/en/solutions/waste/', de: '/de/loesungen/abfall/', ar: '/ar/solutions/waste/', it: '/it/soluzioni/sprechi/' },
  finance: { en: '/en/solutions/reconciliation/', de: '/de/loesungen/abgleich/', ar: '/ar/solutions/reconciliation/', it: '/it/soluzioni/riconciliazione/' },
  book: { en: '/en/book-a-call/', de: '/de/gespraech-buchen/', ar: '/ar/book-a-call/', it: '/it/prenota-una-chiamata/' },
  faq: { en: '/en/faq/', de: '/de/faq/', ar: '/ar/faq/', it: '/it/faq/' },
  legal: { en: '/en/legal-notice/', de: '/de/impressum/', ar: '/ar/legal-notice/', it: '/it/note-legali/' },
  privacy: { en: '/en/privacy/', de: '/de/datenschutz/', ar: '/ar/privacy/', it: '/it/privacy/' },
} as const satisfies Record<string, Record<Locale, string>>;

/** Pages folded into others: their old addresses open the page that took them in, at the row that holds them
    (`[slug].astro` writes a small redirect page for each). Expiring soon and Over pouring are pages again (round 4). */
export const legacy = {
  orders: { to: 'forecasting', anchor: 'approvals', from: { en: '/en/solutions/orders-approvals/', de: '/de/loesungen/bestellungen-freigaben/', ar: '/ar/solutions/orders-approvals/', it: '/it/soluzioni/ordini-approvazioni/' } },
  reports: { to: 'finance', anchor: 'reports', from: { en: '/en/solutions/reports/', de: '/de/loesungen/berichte/', ar: '/ar/solutions/reports/', it: '/it/soluzioni/report/' } },
  cash: { to: 'finance', anchor: 'cash', from: { en: '/en/solutions/cash/', de: '/de/loesungen/bargeld/', ar: '/ar/solutions/cash/', it: '/it/soluzioni/contanti/' } },
  cases: { to: 'finance', anchor: 'cases', from: { en: '/en/solutions/money-back-list/', de: '/de/loesungen/rueckholliste/', ar: '/ar/solutions/money-back-list/', it: '/it/soluzioni/lista-recuperi/' } },
} as const;

export type PageKey = keyof typeof pages;

/** A feature's address: its own page, or the page that holds it at its anchor */
export const featureHref = (k: FeatureKey, lang: Locale) => {
  const a = anchorOf[k];
  return pages[holderOf(k)][lang] + (a ? `#${a}` : '');
};

/** Every old address under the solutions folder in one language, and where it goes now: the pages folded in round 3
    (`legacy`) and the eleven pages of 24 to 30 Nov 2026 (`before`), less any address a live page still uses */
export const redirectsIn = (lang: Locale) => {
  const live = new Set(solutionKeys.map((k) => pages[k][lang] as string));
  const out: { from: string; to: string }[] = [];
  for (const x of Object.values(legacy)) out.push({ from: x.from[lang], to: `${pages[x.to][lang]}#${x.anchor}` });
  for (const k of featureKeys) if (!live.has(before[k][lang])) out.push({ from: before[k][lang], to: featureHref(k, lang) });
  return out.map((r) => ({ ...r, slug: r.from.split('/').filter(Boolean).pop()! }));
};

/** Pages that exist in only some languages. Every other page exists in all four. */
const partial: Partial<Record<PageKey, readonly Locale[]>> = {};
export const langsOf = (page: PageKey): readonly Locale[] => partial[page] ?? locales;

export const href = (page: PageKey, lang: Locale, hash = '') => pages[page][lang] + hash;

/** Right-to-left languages. */
export const isRtl = (lang: Locale) => lang === 'ar';
export const dirOf = (lang: Locale) => (isRtl(lang) ? 'rtl' : 'ltr');

/** Locale tags for dates, Open Graph and structured data. */
export const intlLocale: Record<Locale, string> = { en: 'en-GB', de: 'de-DE', ar: 'ar-AE-u-nu-latn', it: 'it-IT' };
export const ogLocale: Record<Locale, string> = { en: 'en_GB', de: 'de_DE', ar: 'ar_AE', it: 'it_IT' };

/** The last path segment of a solution page, used by the [slug] routes. */
export const slugOf = (key: SolutionKey, lang: Locale) => pages[key][lang].split('/').filter(Boolean).pop()!;
