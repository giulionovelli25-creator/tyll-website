// The cards of the "Keep exploring" row (`src/components/NextPages.astro`, 29 Nov 2026): the four main pages, each with
// its photograph and its own headline, so a card promises exactly what the page opens on.
import type { ImageMetadata } from 'astro';
import { t, href, type Locale } from '../i18n';
import type { PageKey } from '../i18n/routes';
import { sustainability } from './sustainability';
import { about } from './about';
import produce from '../assets/photos/forecast-produce.jpg';
import tickets from '../assets/photos/reconciliation-tickets.jpg';
import bin from '../assets/photos/waste-bin.jpg';
import zurich from '../assets/photos/sus-zurich.jpg';

export type NextItem = { url: string; name: string; line: string; photo: ImageMetadata; focus: string };

export const mainPages = (lang: Locale): (NextItem & { key: PageKey })[] => {
  const d = t(lang);
  return [
    { key: 'solutions', url: href('solutions', lang), name: d.nav.solutions, line: d.solutionPage.indexTitle, photo: produce, focus: '50% 50%' },
    { key: 'how', url: href('how', lang), name: d.nav.how, line: d.howPage.h1, photo: tickets, focus: '60% 40%' },
    { key: 'sustainability', url: href('sustainability', lang), name: d.nav.sustainability, line: sustainability[lang].hero.title.join(' '), photo: bin, focus: '50% 55%' },
    { key: 'about', url: href('about', lang), name: d.nav.about, line: about[lang].hero.title, photo: zurich, focus: '35% 50%' },
  ];
};
