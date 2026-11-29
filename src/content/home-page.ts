// The homepage's words (29 Nov 2026, the owner's brief "Rebuild the tyll.ai homepage"). The hero's label, headline,
// line and its link down the page are `hero.for`, `hero.title`, `hero.sub` and `hero.how` in the language files (the
// share images read `hero.title`); the free pilot line is `home.tour.offer`. Here: the three chapters (Stock,
// Purchasing, Waste), the nightly check band and the closing call to action. No dashes as punctuation, no numbers,
// names or results that are not the owner's own. German is written to read naturally, not word for word; Arabic is
// written right to left by the page.
import type { Locale, SolutionKey } from '../i18n/routes';

type Text = Record<Locale, string>;
const t = (en: string, de: string, ar: string, it: string): Text => ({ en, de, ar, it });

/** The white card under each chapter's line, always shown */
export const fixLabel = t('How Tyll fixes it', 'So löst Tyll das', 'كيف يحل Tyll ذلك', 'Come lo risolve Tyll');
export const seeHow = t('See how', 'So geht’s', 'اكتشف كيف', 'Scopri come');

export type Chapter = { id: string; label: Text; title: Text; line: Text; fix: Text; page: SolutionKey };

/** Chapters 01 and 02, on light grounds; 02 mirrored */
export const chapters: Chapter[] = [
  {
    id: 'stock',
    label: t('01 / 03 · Stock', '01 / 03 · Bestand', '01 / 03 · المخزون', '01 / 03 · Scorte'),
    title: t('Counting stock takes hours.', 'Bestand zählen dauert Stunden.', 'عدّ المخزون يستغرق ساعات.', 'Contare le scorte richiede ore.'),
    line: t(
      'And the clipboard count is out of date by the next service.',
      'Und die Zählung auf dem Klemmbrett ist beim nächsten Service schon veraltet.',
      'والعدّ على لوح الكتابة يصبح قديمًا قبل الخدمة التالية.',
      'E il conteggio sul blocco è già vecchio al servizio successivo.',
    ),
    fix: t(
      'Tyll works out your stock every night from sales, deliveries and waste.',
      'Tyll berechnet Ihren Bestand jede Nacht aus Verkäufen, Lieferungen und Abfall.',
      'يحسب Tyll مخزونك كل ليلة من المبيعات والتوريدات والهدر.',
      'Tyll calcola le tue scorte ogni notte da vendite, consegne e sprechi.',
    ),
    page: 'stock',
  },
  {
    id: 'purchasing',
    label: t('02 / 03 · Purchasing', '02 / 03 · Einkauf', '02 / 03 · المشتريات', '02 / 03 · Acquisti'),
    title: t('Every order is a guess.', 'Jede Bestellung ist geraten.', 'كل طلب مجرد تخمين.', 'Ogni ordine è un’ipotesi.'),
    line: t(
      'So everyone orders a little extra, just in case.',
      'Also bestellt jeder ein bisschen mehr, sicherheitshalber.',
      'فيطلب الجميع أكثر قليلًا، احتياطًا.',
      'Così tutti ordinano un po’ di più, per sicurezza.',
    ),
    fix: t(
      'Tomorrow’s order is ready for every supplier each morning, based on what you actually sell.',
      'Jeden Morgen liegt für jeden Lieferanten die Bestellung für morgen bereit, berechnet aus dem, was Sie wirklich verkaufen.',
      'كل صباح يكون طلب الغد جاهزًا لكل مورّد، بناءً على ما تبيعه فعلًا.',
      'Ogni mattina l’ordine di domani è pronto per ogni fornitore, in base a ciò che vendi davvero.',
    ),
    page: 'forecasting',
  },
];

/** Chapter 03, full bleed and dark, with the sourced figure */
export const waste = {
  id: 'waste',
  label: t('03 / 03 · Waste', '03 / 03 · Abfall', '03 / 03 · الهدر', '03 / 03 · Sprechi'),
  title: t('So it ends up in the bin.', 'Also landet es im Müll.', 'فينتهي في سلة المهملات.', 'Così finisce nel cestino.'),
  line: t(
    'Too much expires on the shelf. Too little means last minute orders at a worse price.',
    'Zu viel läuft im Regal ab. Zu wenig heißt kurzfristige Bestellungen zu schlechteren Preisen.',
    'الكثير تنتهي صلاحيته على الرف، والقليل يعني طلبات في اللحظة الأخيرة بأسعار أسوأ.',
    'Troppo scade sullo scaffale. Troppo poco significa ordini dell’ultimo minuto a prezzi peggiori.',
  ),
  fix: t(
    'Tyll flags what’s about to expire, so you only buy what you’ll use.',
    'Tyll zeigt rechtzeitig, was bald abläuft, damit Sie nur kaufen, was Sie verbrauchen.',
    'ينبّهك Tyll إلى ما يقترب من انتهاء صلاحيته، فلا تشتري إلا ما ستستخدمه.',
    'Tyll segnala ciò che sta per scadere, così compri solo ciò che userai.',
  ),
  page: 'expiry' as SolutionKey,
  // WRAP's figure is for UK hospitality and food service, so the sentence keeps both words
  stat: {
    figure: t('18%', '18 %', '18%', '18%'),
    text: t(
      'of the food bought in UK hospitality and food service is thrown away.',
      'der in Hotellerie und Gastronomie in Großbritannien gekauften Lebensmittel werden weggeworfen.',
      'من الطعام الذي يشتريه قطاع الضيافة وخدمات الطعام في المملكة المتحدة يُرمى.',
      'del cibo acquistato da hotel e ristorazione nel Regno Unito viene buttato.',
    ),
    source: t('Source: WRAP', 'Quelle: WRAP', 'المصدر: WRAP', 'Fonte: WRAP'),
    url: 'https://www.wrap.ngo/sites/default/files/2025-06/WRAP-UK-Food-Waste-and-Food-Surplus-Key-Facts-July-2025-v5.pdf',
  },
};

/** The nightly check band, on the indigo, with the systems Tyll reads */
export const band = {
  label: t('One check, every night', 'Eine Prüfung, jede Nacht', 'فحص واحد كل ليلة', 'Un controllo, ogni notte'),
  title: t(
    'While you close, Tyll checks what was bought, stocked and sold.',
    'Während Sie schließen, prüft Tyll, was eingekauft, gelagert und verkauft wurde.',
    'بينما تُغلق، يفحص Tyll ما اشتُري وما خُزّن وما بيع.',
    'Mentre chiudi, Tyll controlla cosa è stato comprato, immagazzinato e venduto.',
  ),
  pills: [
    t('Stock counted for you', 'Bestand für Sie gezählt', 'المخزون محسوب لك', 'Scorte contate per te'),
    t('Tomorrow’s order ready', 'Bestellung für morgen fertig', 'طلب الغد جاهز', 'Ordine di domani pronto'),
    t('Expiring stock flagged', 'Ablaufende Ware markiert', 'المخزون القريب من الانتهاء مُعلَّم', 'Scorte in scadenza segnalate'),
  ],
  small: t(
    'Read only. Nothing to install. Works with the systems you already run.',
    'Nur lesend. Nichts zu installieren. Arbeitet mit den Systemen, die Sie schon nutzen.',
    'للقراءة فقط. لا شيء للتثبيت. يعمل مع الأنظمة التي تستخدمها بالفعل.',
    'Sola lettura. Niente da installare. Funziona con i sistemi che usi già.',
  ),
  safe: t('Encrypted and hosted in the EU.', 'Verschlüsselt und in der EU gehostet.', 'مشفّرة ومستضافة في الاتحاد الأوروبي.', 'Cifrati e ospitati nell’UE.'),
  // the screen reader name of the moving row of logos
  systems: t('Systems Tyll works with', 'Systeme, mit denen Tyll arbeitet', 'الأنظمة التي يعمل معها Tyll', 'Sistemi con cui funziona Tyll'),
};

/** The closing call to action, on the night with the wave */
export const close = {
  title: t('See it on your own numbers.', 'Sehen Sie es an Ihren eigenen Zahlen.', 'شاهده على أرقامك أنت.', 'Guardalo sui tuoi numeri.'),
  text: t(
    'A 15 minute call about your kitchen, outlets and purchasing. Then a free 30 day pilot on your own data.',
    'Ein Gespräch von 15 Minuten über Ihre Küche, Ihre Outlets und Ihren Einkauf. Danach ein kostenloser Pilot über 30 Tage mit Ihren eigenen Daten.',
    'مكالمة مدتها 15 دقيقة عن مطبخك ومنافذك ومشترياتك، ثم تجربة مجانية لمدة 30 يومًا على بياناتك أنت.',
    'Una chiamata di 15 minuti sulla tua cucina, i tuoi punti vendita e i tuoi acquisti. Poi un pilota gratuito di 30 giorni sui tuoi dati.',
  ),
  more: t('See how it works', 'So funktioniert’s', 'اكتشف كيف يعمل', 'Scopri come funziona'),
  small: t('No savings found, nothing to pay.', 'Keine Einsparung, nichts zu zahlen.', 'إن لم نجد توفيرًا، فلا تدفع شيئًا.', 'Nessun risparmio trovato, niente da pagare.'),
};
