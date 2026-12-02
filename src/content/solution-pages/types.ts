// The solution page template (29 Nov 2026, the owner's brief "Rebuild the solution page template"). Every page under
// /solutions/ renders through one layout, src/components/pages/SolutionTemplate.astro, with typed props per section.
// Each page's own copy lives in src/content/solution-pages/<key>.ts, every language side by side; the facts the
// demo's films show (figures, the example card, the without and with lines, the features and their points) stay in
// src/content/solutions-*.ts, where the Solutions menu and page read them too, so a figure read off a film is written
// once. build.ts puts the two together into the props below.
import type { ImageMetadata } from 'astro';
import type { IconName } from '../../config/icons';
import type { Locale, FeatureKey, SolutionKey } from '../../i18n/routes';

export type Text = Record<Locale, string>;
export const t = (en: string, de: string, ar: string, it: string): Text => ({ en, de, ar, it });

/** A page's own copy, in every language (src/content/solution-pages/<key>.ts) */
export type PageSource = {
  key: FeatureKey;
  /** The hero, where it differs from the page's existing headline, marked word and line */
  hero?: { headline: Text; mark: Text; line: Text };
  /** The dark card over the film's corner, where it differs from the example card's figure; always a figure the film shows */
  callout?: { figure: Text; label: Text };
  /** How it works, in three steps */
  howSteps: [Text, Text, Text];
  /** What changes with Tyll: each row's label, and either its own two lines or which of the page's without and with
      lines it pairs (indices into `compare` in solutions-*.ts), of the page's own feature or, since 30 Nov 2026, of a
      feature it took in (`from`) */
  comparison: { label: Text; without?: Text; with?: Text; pair?: [number, number]; from?: FeatureKey }[];
  /** The four features shown as cards, by row id, with an optional plainer title and line, and the example chip: a real
      entry from the demo's data, or none */
  features: { id: string; title?: Text; line?: Text; chip?: Text }[];
  /** Questions kitchens ask: a FAQ answer by its id on the FAQ page, or the page's own question and answer */
  faq: ({ faqId: string } | { q: Text; a: Text })[];
};

/** The props of each section of the layout, in one language */
export type SolutionPageProps = {
  key: SolutionKey;
  name: string;
  icon: IconName;
  meta: { title: string; description: string };
  hero: {
    headline: string;
    mark: string;
    line: string;
    tryHref?: string;
    video: { src: string; poster: string; label: string };
    callout: { figure: string; label: string };
  };
  howSteps: string[];
  comparisonRows: { label: string; without: string; with: string }[];
  example: { figure: string; label: string; rows: { k: string; v: string }[] };
  features: { id: string; title: string; line: string; chip?: string }[];
  /** every feature of the page, behind "See every feature": its anchor (old addresses land on it), name, line, points */
  allFeatures: { id: string; title: string; line: string; points: string[]; group?: boolean }[];
  /** the page's other points that are not features of their own */
  allPoints: string[];
  faq: { q: string; a: string }[];
  related: { title: string; items: { url: string; name: string; line: string; photo: ImageMetadata; focus: string }[] };
};
