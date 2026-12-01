// The words inside the homepage's animated cards (29 Nov 2026, the owner: "professional looking animations that can
// convert and express what the numbers and words are describing"): the three small product cards of "Three places you
// lose money" (`ThreePlaces.astro`) and the charts of "Why it matters, in three numbers" (`WhyNumbers.astro`). Every
// figure is the demo hotel's own (€159, €1,565 at 06:00, €321) or the sources' (18%, 7×, 190 Cokes, €1,150); the item
// names are the demo's. Arabic carries no alcohol. Labels the cards share with other pages come from there.
import type { Locale } from '../i18n/routes';

type Text = Record<Locale, string>;
const t = (en: string, de: string, ar: string, it: string): Text => ({ en, de, ar, it });

/** a sum of euros, written as each language writes it */
export const euros = (n: number, lang: Locale) => {
  const s = n.toLocaleString(lang === 'de' || lang === 'it' ? 'de-DE' : 'en-GB');
  return lang === 'de' || lang === 'it' ? `${s} €` : `€${s}`;
};

export const placesUi = {
  tonight: t('Tonight', 'Heute Nacht', 'الليلة', 'Stanotte'),
  inputs: [t('Sales', 'Verkäufe', 'المبيعات', 'Vendite'), t('Deliveries', 'Lieferungen', 'التوريدات', 'Consegne'), t('Waste', 'Abfall', 'الهدر', 'Sprechi')],
  items: {
    water: t('Still water', 'Stilles Wasser', 'مياه بدون غاز', 'Acqua naturale'),
    brioche: t('Brioche buns', 'Brioche-Brötchen', 'خبز البريوش', 'Panini brioche'),
  },
  useBy: t('Use by tomorrow', 'Bis morgen verbrauchen', 'للاستخدام قبل الغد', 'Da usare entro domani'),
  order: t('Tomorrow’s order', 'Bestellung für morgen', 'طلبية الغد', 'Ordine di domani'),
  draft: t('Draft', 'Entwurf', 'مسودة', 'Bozza'),
  sent: t('Sent at 06:00', 'Um 06:00 gesendet', 'أُرسلت الساعة 06:00', 'Inviato alle 06:00'),
  limits: t('Within your limits', 'Innerhalb Ihrer Limits', 'ضمن حدودك', 'Entro i tuoi limiti'),
  bills: t('Last night’s bills', 'Rechnungen von gestern Abend', 'فواتير الليلة الماضية', 'I conti di ieri sera'),
  bill: t('Bill', 'Rechnung', 'الفاتورة', 'Conto'),
  ticket: t('Ticket', 'Bon', 'التذكرة', 'Comanda'),
  table: t('Table 12', 'Tisch 12', 'الطاولة 12', 'Tavolo 12'),
  room: t('Room 1412', 'Zimmer 1412', 'الغرفة 1412', 'Camera 1412'),
  cans: t('375 cans', '375 Dosen', '375 علبة', '375 lattine'),
};

export const numbersUi = {
  /** the 18% grid */
  hundred: t('18 of every 100 bought', '18 von 100 gekauften', '18 من كل 100 مشتراة', '18 su 100 acquistati'),
  /** the 7× bars */
  putIn: t('Put in', 'Investiert', 'المستثمر', 'Investito'),
  gotBack: t('Got back', 'Zurück', 'العائد', 'Recuperato'),
  /** the 190 dots */
  cokes: t('190 Cokes, taken off the bill', '190 Cola, von der Rechnung genommen', '190 كوكاكولا أُزيلت من الفاتورة', '190 Coca-Cola tolte dal conto'),
};

/** "Where we are today" on the homepage (29 Nov 2026, the owner: live in coffee shops in Berlin, testing and refining;
    hotels next, in talks with many; "make it sound like it's not a pitch", in a way that "increases our trust and does
    not make us seem like we are larping"). Plain status, no logos, no superlatives, nothing the owner did not say. */
export const today = {
  title: t('Where we are today.', 'Wo wir heute stehen.', 'أين نحن اليوم.', 'Dove siamo oggi.'),
  intro: t(
    'Tyll is young, and we build it close to the people who use it.',
    'Tyll ist jung, und wir bauen es nah an den Menschen, die es nutzen.',
    'ما زال Tyll في بدايته، ونبنيه قريبًا من الأشخاص الذين يستخدمونه.',
    'Tyll è giovane, e lo costruiamo vicino alle persone che lo usano.',
  ),
  live: {
    status: t('Live', 'Live', 'يعمل الآن', 'Attivo'),
    place: t('Coffee shops in Berlin', 'Cafés in Berlin', 'مقاهٍ في برلين', 'Caffetterie a Berlino'),
    text: t(
      'Tyll runs there every night. It is where we test each part and keep improving it.',
      'Dort läuft Tyll jede Nacht. Hier testen wir jeden Teil und verbessern ihn laufend.',
      'يعمل Tyll هناك كل ليلة. هناك نختبر كل جزء ونواصل تحسينه.',
      'Lì Tyll gira ogni notte. È dove testiamo ogni parte e continuiamo a migliorarla.',
    ),
  },
  next: {
    status: t('Next', 'Als Nächstes', 'التالي', 'Prossimo passo'),
    place: t('Hotels', 'Hotels', 'الفنادق', 'Hotel'),
    text: t(
      'We are in talks with several, and the first are getting ready to start.',
      'Wir sind mit mehreren im Gespräch, und die ersten bereiten den Start vor.',
      'نحن في محادثات مع عدد منها، وأولها يستعد للبدء.',
      'Siamo in contatto con diversi hotel, e i primi si preparano a partire.',
    ),
  },
  story: t('Read our story', 'Unsere Geschichte lesen', 'اقرأ قصتنا', 'Leggi la nostra storia'),
};
