// The homepage's words (29 Nov 2026, the owner: "you are seriously over complicating things"). Four parts only: the
// kitchen photograph with the headline (`hero.title` and `hero.sub` in the language files, which the share images read
// too), the problem as three cards in a row, each opening on how Tyll fixes it (the owner's own three: time lost searching and counting stock, purchasing
// and outlets disconnected, waste building up because of both), the systems banner, and a personalised demo. No dashes
// as punctuation, no numbers, names or results that are not the owner's own. Arabic says outlets where the others say
// bars (no alcohol on Arabic pages) and is written right to left by the page.
import type { Locale, SolutionKey } from '../i18n/routes';

type Text = Record<Locale, string>;
const t = (en: string, de: string, ar: string, it: string): Text => ({ en, de, ar, it });

export const problem = {
  title: t('Why money leaves the kitchen.', 'Warum Geld die Küche verlässt.', 'لماذا يغادر المال المطبخ.', 'Perché il denaro esce dalla cucina.'),
  // three in a row again (29 Nov 2026, the owner: the cause and effect layout "does not work ... put it back to being
  // three in a row", keeping the fix that opens on each card). The bar at each card's foot is `fixLabel`; it opens on
  // the fix and `seeHow`
  fixLabel: t('How Tyll fixes it', 'So löst Tyll das', 'كيف يحل Tyll ذلك', 'Come lo risolve Tyll'),
  seeHow: t('See how', 'So geht’s', 'اكتشف كيف', 'Scopri come'),
  // each card: its number, the problem in a title and one line, how Tyll fixes it (only what the product does), and the
  // page that shows it
  points: [
    {
      label: '01',
      title: t('Counting stock takes hours', 'Bestand zählen dauert Stunden', 'عدّ المخزون يستغرق ساعات', 'Contare le scorte richiede ore'),
      line: t(
        'Clipboard counts are out of date by the next service.',
        'Zählungen mit dem Klemmbrett sind beim nächsten Service schon veraltet.',
        'العدّ اليدوي يصبح قديمًا قبل الخدمة التالية.',
        'I conteggi a mano sono già vecchi al servizio successivo.',
      ),
      fix: t(
        'Tyll works out your stock every night from sales, deliveries and waste.',
        'Tyll berechnet Ihren Bestand jede Nacht aus Verkäufen, Lieferungen und Abfall.',
        'يحسب Tyll مخزونك كل ليلة من المبيعات والتوريدات والهدر.',
        'Tyll calcola le tue scorte ogni notte da vendite, consegne e sprechi.',
      ),
      page: 'stock' as SolutionKey,
    },
    {
      label: '02',
      title: t('Every order is a guess', 'Jede Bestellung ist geraten', 'كل طلب مجرد تخمين', 'Ogni ordine è un’ipotesi'),
      line: t(
        'The kitchen knows what it needs. Purchasing only sees invoices.',
        'Die Küche weiß, was sie braucht. Der Einkauf sieht nur Rechnungen.',
        'يعرف المطبخ ما يحتاجه، ولا يرى قسم المشتريات إلا الفواتير.',
        'La cucina sa cosa le serve. Gli acquisti vedono solo le fatture.',
      ),
      fix: t(
        'Everyone sees the same numbers, and tomorrow’s order is ready each morning.',
        'Alle sehen dieselben Zahlen, und die Bestellung für morgen ist jeden Morgen fertig.',
        'يرى الجميع الأرقام نفسها، ويكون طلب الغد جاهزًا كل صباح.',
        'Tutti vedono gli stessi numeri e l’ordine per domani è pronto ogni mattina.',
      ),
      page: 'forecasting' as SolutionKey,
    },
    {
      label: '03',
      title: t('Waste builds up because of it', 'Deshalb wächst der Abfall', 'فيتراكم الهدر بسبب ذلك', 'E così lo spreco cresce'),
      line: t(
        'Too much stock expires on the shelf and ends up in the bin.',
        'Zu viel Ware läuft im Regal ab und landet im Müll.',
        'المخزون الزائد تنتهي صلاحيته على الرف وينتهي في سلة المهملات.',
        'Le scorte in eccesso scadono sullo scaffale e finiscono nel cestino.',
      ),
      fix: t(
        'Tyll flags what’s about to expire so you only buy what you’ll use.',
        'Tyll zeigt, was bald abläuft, damit Sie nur kaufen, was Sie verbrauchen.',
        'ينبّهك Tyll إلى ما يقترب من انتهاء صلاحيته، فلا تشتري إلا ما ستستخدمه.',
        'Tyll segnala ciò che sta per scadere, così compri solo ciò che userai.',
      ),
      page: 'expiry' as SolutionKey,
    },
  ],
  // the size of it, beside the heading: the sourced WRAP figure the site has used since 9 Nov 2026. WRAP's figure is
  // for UK hospitality and food service, so the sentence keeps both words
  stat: {
    figure: t('18%', '18 %', '18%', '18%'),
    text: t(
      'of the food bought by UK hospitality and food service is thrown away.',
      'der Lebensmittel, die Hotellerie und Gastronomie in Großbritannien einkaufen, werden weggeworfen.',
      'من الطعام الذي يشتريه قطاع الضيافة وخدمات الطعام في المملكة المتحدة يُرمى.',
      'del cibo acquistato da hotel e ristorazione nel Regno Unito viene buttato.',
    ),
    source: t('Source: WRAP, 2025', 'Quelle: WRAP, 2025', 'المصدر: WRAP، 2025', 'Fonte: WRAP, 2025'),
    url: 'https://www.wrap.ngo/sites/default/files/2025-06/WRAP-UK-Food-Waste-and-Food-Surplus-Key-Facts-July-2025-v5.pdf',
  },
};

export const demo = {
  title: t('Book a personalised demo.', 'Buchen Sie eine persönliche Demo.', 'احجز عرضًا توضيحيًا مخصصًا.', 'Prenota una demo personalizzata.'),
  text: t(
    'A 15 minute call about how your kitchen, outlets and purchasing work today. We show you how Tyll fixes all three.',
    'Ein Gespräch von 15 Minuten darüber, wie Küche, Outlets und Einkauf heute arbeiten. Wir zeigen Ihnen, wie Tyll alle drei Probleme löst.',
    'مكالمة مدتها 15 دقيقة عن طريقة عمل مطبخك ومنافذك ومشترياتك اليوم، ونريك كيف يحل Tyll المشكلات الثلاث.',
    'Una chiamata di 15 minuti su come lavorano oggi cucina, punti vendita e acquisti. Ti mostriamo come Tyll risolve tutti e tre i problemi.',
  ),
  // for readers not ready to book (29 Nov 2026)
  more: t('See how it works', 'So funktioniert’s', 'اكتشف كيف يعمل', 'Scopri come funziona'),
};
