// The solution pages (round 4, 24 Nov 2026): the demo's nine, three per section (Stock and waste, Purchasing,
// Reconciliation), plus Revenue and reports and Suppliers, shown as "More in Tyll". Every page uses the same template: a
// question, one line, what you are about to see (three steps, which are also the film's chapters), the film and "Also
// in …", where the smaller features it took in are collapsed rows. The pages live in one file per section; this file
// holds the shape and the sections.

import type { IconName } from '../config/icons';
import type { ImageMetadata } from 'astro';
import type { Locale, FeatureKey, SolutionKey } from '../i18n/routes';
import { stockWaste } from './solutions-stock';
import { purchasing } from './solutions-purchasing';
import { reconciliation } from './solutions-recon';
import { moreInTyll } from './solutions-more';

type Text = Record<Locale, string>;
export type Solution = {
  key: FeatureKey;
  icon: IconName;
  /** The colour of the solution's section in the product: Stock and waste teal, Purchasing blue, Reconciliation violet */
  tone: 'teal' | 'violet' | 'blue' | 'rose';
  /** The one word or phrase of the headline shown in that colour: an exact part of the headline in each language */
  mark: Text;
  /** The photograph beside the question, and where its subject sits */
  pagePhoto: ImageMetadata;
  pagePhotoFocus: string;
  /** A sourced number shown after "Also in", always one the site already has: one of the homepage's three numbers
      (`home.why.cards`). Until 28 Nov 2026 it could also be a line of the hotel story or a FAQ answer; those only
      repeated the problem, and `compare` now says it better. */
  proof?: { kind: 'number'; card: 0 | 2 };
  name: Text;
  /** The page's one line: under its name in the Solutions menu and on the Solutions page's card */
  menu: Text;
  headline: Text;
  intro: Text;
  /** "Without Tyll / With Tyll" under the film (28 Nov 2026, the owner's rating of the pages): three short lines each,
      the way it is today and the way it is with Tyll, in plain words and only from what the page already says */
  compare: { without: Text[]; with: Text[] };
  /** One figure card beside "What changes with Tyll" (28 Nov 2026, the owner: a money line and a visual on every page):
      the demo hotel's own figure as its screen shows it, what it is, and two or three of the screen's other figures.
      Never a new claim: every number is on the demo's screen in the page's film, labelled as an example. */
  detail: { figure: Text; label: Text; rows: { k: Text; v: Text }[] };
  /** "What you are about to see": three steps, in the film's order; their titles are the film's chapters */
  see: { title: Text; text: Text }[];
  /** "Also in …" under the film: usually one list of three to six points */
  more: { title?: Text; lead?: Text; points: Text[]; foot?: Text; next?: Text }[];
  /** Checks still being built, shown small and muted after "Also in …" */
  soon?: { lead: Text; items: Text[] };
  /** The photo card on the Solutions page: its photograph, where its subject sits, and the three points it opens to */
  photo: ImageMetadata;
  photoFocus: string;
  tilePoints: Text[];
  /** The smaller features this page took in, as collapsed rows under "Also in …". `id` is the row's anchor (old
      addresses redirect to it); `film` names its clip in public/media/film/<lang>/, loaded when the row opens. */
  rows?: { id: string; icon: Solution['icon']; film?: string; name: Text; line: Text; points: Text[]; next?: Text }[];
};

export const solutions: Record<FeatureKey, Solution> = { ...stockWaste, ...purchasing, ...reconciliation, ...moreInTyll };

const t = (en: string, de: string, ar: string, it: string): Text => ({ en, de, ar, it });

/** The three sections, as in the demo's menu. `id` is the anchor on the Solutions page; `keys` are its three pages in
    the demo's order, listed the same way in the Solutions menu and on the Solutions page. */
export const sections = [
  {
    id: 'stock-waste',
    name: t('Stock and waste', 'Bestand und Abfall', 'المخزون والهدر', 'Scorte e sprechi'),
    text: t('What you have, what expires and what goes in the bin.', 'Was Sie haben, was abläuft und was im Müll landet.', 'ما لديك، وما تنتهي صلاحيته، وما ينتهي في سلة المهملات.', 'Cosa hai, cosa scade e cosa finisce nel bidone.'),
    keys: ['stock', 'expiry', 'waste'],
  },
  {
    id: 'purchasing',
    name: t('Purchasing', 'Einkauf', 'المشتريات', 'Acquisti'),
    text: t('What to order, how it is sent and what arrives.', 'Was zu bestellen ist, wie es rausgeht und was ankommt.', 'ماذا تطلب، وكيف يُرسل، وماذا يصل.', 'Cosa ordinare, come parte e cosa arriva.'),
    keys: ['forecasting', 'auto', 'deliveries'],
  },
  {
    id: 'reconciliation',
    name: t('Reconciliation', 'Abgleich', 'المطابقة', 'Riconciliazione'),
    text: t('Where stock, drinks and money go missing.', 'Wo Ware, Getränke und Geld verloren gehen.', 'أين تُفقد البضائع والمشروبات والأموال.', 'Dove si perdono merce, bevande e denaro.'),
    keys: ['takes', 'pour', 'finance'],
  },
] as const satisfies readonly { id: string; name: Text; text: Text; keys: readonly FeatureKey[] }[];

export type SectionId = (typeof sections)[number]['id'];
/** The section a page belongs to; Revenue and reports and Suppliers belong to none ("More in Tyll"). */
export const sectionOf = (key: FeatureKey) => sections.find((s) => (s.keys as readonly FeatureKey[]).includes(key));
/** The pages outside the nine, linked as "More in Tyll" under the Solutions cards and in the footer. */
export const moreKeys = ['revenue', 'suppliers'] as const satisfies readonly FeatureKey[];

/** The four solution pages (30 Nov 2026, the owner: eleven pages were too many): named as the homepage's chapters, with
    their icon and their one line in the Solutions menu, on the Solutions page and in the footer. Each line says what the
    page holds, from the lines of the features it took in. The Waste page wears the bin, as Expiring soon's clock would
    not say waste. */
export const solutionPages: Record<SolutionKey, { name: Text; menu: Text; icon: IconName }> = {
  stock: {
    name: t('Stock', 'Bestand', 'المخزون', 'Scorte'),
    menu: t('Know what runs out first, and where stock went.', 'Wissen, was zuerst ausgeht, und wo Ware geblieben ist.', 'اعرف ما ينفد أولًا، وأين ذهب المخزون.', 'Sai cosa finisce prima, e dove è finita la merce.'),
    icon: stockWaste.stock.icon,
  },
  forecasting: {
    name: t('Purchasing', 'Einkauf', 'المشتريات', 'Acquisti'),
    menu: t('What to order, sent at 06:00, checked on arrival.', 'Was zu bestellen ist, um 06:00 verschickt, bei Ankunft geprüft.', 'ماذا تطلب، يُرسل الساعة 06:00، ويُفحص عند الوصول.', 'Cosa ordinare, inviato alle 06:00, controllato all’arrivo.'),
    icon: purchasing.forecasting.icon,
  },
  expiry: {
    name: t('Waste', 'Abfall', 'الهدر', 'Sprechi'),
    menu: t('Use it before it expires, and see what waste costs.', 'Verbrauchen, bevor es abläuft, und sehen, was Abfall kostet.', 'استخدمه قبل أن تنتهي صلاحيته، واعرف كم يكلفك الهدر.', 'Usalo prima che scada, e vedi quanto costano gli sprechi.'),
    icon: stockWaste.waste.icon,
  },
  finance: {
    name: t('Reconciliation', 'Abgleich', 'المطابقة', 'Riconciliazione'),
    menu: t('Bills, drinks and outlets, checked every night.', 'Rechnungen, Getränke und Outlets, jede Nacht geprüft.', 'الفواتير والمشروبات والمنافذ، تُفحص كل ليلة.', 'Conti, bevande e punti vendita, controllati ogni notte.'),
    icon: reconciliation.finance.icon,
  },
};
