// The homepage's words (29 Nov 2026, the owner's brief "Rebuild the tyll.ai homepage"). The hero's label, headline,
// line and its link down the page are `hero.for`, `hero.title`, `hero.sub` and `hero.how` in the language files (the
// share images read `hero.title`); the free pilot line is `home.tour.offer`. Here: the four chapters (Stock,
// Purchasing, Waste, and since 29 Nov 2026 late Reconciliation), the nightly check band and the closing call to action. No dashes as punctuation, no numbers,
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
    label: t('01 / 04 · Stock', '01 / 04 · Bestand', '01 / 04 · المخزون', '01 / 04 · Scorte'),
    title: t('Counting stock takes hours.', 'Bestand zählen dauert Stunden.', 'عدّ المخزون يستغرق ساعات.', 'Contare le scorte richiede ore.'),
    line: t(
      'And the clipboard count is out of date by the next service.',
      'Und die Zählung auf dem Klemmbrett ist beim nächsten Service schon veraltet.',
      'والعدّ على لوح الكتابة يصبح قديمًا قبل الخدمة التالية.',
      'E il conteggio sul blocco è già vecchio al servizio successivo.',
    ),
    fix: t(
      'Tyll works out your stock every night from sales, deliveries and waste. You only spot check a few items.',
      'Tyll berechnet den Bestand jede Nacht aus Verkäufen, Lieferungen und Abfall. Sie prüfen nur noch Stichproben.',
      'يحسب Tyll مخزونك كل ليلة من المبيعات والتوريدات والهدر. ولا تفحص إلا أصنافًا قليلة.',
      'Tyll calcola le tue scorte ogni notte da vendite, consegne e sprechi. Controlli a campione solo pochi articoli.',
    ),
    page: 'stock',
  },
  {
    id: 'purchasing',
    label: t('02 / 04 · Purchasing', '02 / 04 · Einkauf', '02 / 04 · المشتريات', '02 / 04 · Acquisti'),
    title: t('Every order is a guess.', 'Jede Bestellung ist geraten.', 'كل طلب مجرد تخمين.', 'Ogni ordine è un’ipotesi.'),
    line: t(
      'So everyone orders a little extra, just in case.',
      'Also bestellt jeder ein bisschen mehr, sicherheitshalber.',
      'فيطلب الجميع أكثر قليلًا، احتياطًا.',
      'Così tutti ordinano un po’ di più, per sicurezza.',
    ),
    fix: t(
      'Tomorrow’s order is ready for every supplier each morning, based on what you actually sell. No more extra, just in case.',
      'Jeden Morgen steht die Bestellung für jeden Lieferanten bereit, nach dem, was Sie wirklich verkaufen. Kein Extra mehr für alle Fälle.',
      'كل صباح يكون طلب الغد جاهزًا لكل مورّد، بناءً على ما تبيعه فعلًا. لا مزيد من الطلب الزائد احتياطًا.',
      'Ogni mattina l’ordine di domani è pronto per ogni fornitore, in base a ciò che vendi davvero. Basta ordinare in più per sicurezza.',
    ),
    page: 'forecasting',
  },
];

/** The four places in one section (30 Nov 2026, the owner chose "four on one screen" from five mockups: the four
    chapters, picture beside text in a box, felt boxy and repeated one template four times). Its heading and line; the
    four cards use the chapters' own words below (`chapters`, `waste`, `bills`), and the sourced 18% sits beside the
    heading. */
export const leaks = {
  // 30 Nov 2026: "Where money leaves the kitchen." repeated the hero's headline under it
  title: t('Four places money slips away.', 'Wo das Geld verschwindet.', 'أربعة مواضع يتسرّب منها المال.', 'Quattro punti in cui si perde denaro.'),
  line: t('Tyll checks all four every night.', 'Tyll prüft alle vier jede Nacht.', 'يفحصها Tyll كلها كل ليلة.', 'Tyll li controlla tutti e quattro ogni notte.'),
};

/** Chapter 04 (29 Nov 2026 late, the owner: "Yes, add it"): the third place money leaves, the bills, after the waste
    chapter, on the light grey with its photograph on the end side. Built only from what the Flagged transactions and
    Over pouring pages already say; it leads to Flagged transactions. */
export const bills: Chapter = {
  id: 'bills',
  label: t('04 / 04 · Reconciliation', '04 / 04 · Abgleich', '04 / 04 · المطابقة', '04 / 04 · Riconciliazione'),
  title: t('And some never reaches the bill.', 'Und manches landet nie auf der Rechnung.', 'وبعضه لا يصل إلى الفاتورة أبدًا.', 'E qualcosa non arriva mai sul conto.'),
  line: t(
    'Drinks poured but never billed. Items taken off after the kitchen sent them.',
    'Getränke ausgeschenkt, aber nie berechnet. Posten gestrichen, nachdem die Küche sie geschickt hat.',
    'مشروبات تُسكب ولا تُحتسب أبدًا، وأصناف تُحذف بعد أن أرسلها المطبخ.',
    'Bevande versate ma mai battute. Piatti tolti dal conto dopo che la cucina li ha mandati.',
  ),
  fix: t(
    'Tyll checks every bill overnight against what the kitchen and bar sent, and shows you only the ones worth a look.',
    'Tyll prüft nachts jede Rechnung gegen das, was Küche und Bar geschickt haben, und zeigt nur, was einen Blick wert ist.',
    'يفحص Tyll كل فاتورة ليلًا مقابل ما أرسله المطبخ والبار، ويعرض عليك فقط ما يستحق النظر.',
    'Tyll controlla ogni conto durante la notte con ciò che cucina e bar hanno mandato, e ti mostra solo quelli che meritano uno sguardo.',
  ),
  page: 'finance',
};

/** Chapter 03, full bleed and dark, with the sourced figure */
export const waste = {
  id: 'waste',
  label: t('03 / 04 · Waste', '03 / 04 · Abfall', '03 / 04 · الهدر', '03 / 04 · Sprechi'),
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

/** The morning brief band, with the systems Tyll reads. Since 30 Nov 2026 right after the hero (an independent review:
    the product showed up only on the fifth screen), so its words no longer repeat the hero's line: it says what the
    reader gets at 7 AM. */
export const band = {
  label: t('Every morning at 7', 'Jeden Morgen um 7', 'كل صباح في السابعة', 'Ogni mattina alle 7'),
  title: t(
    'One email tells you what to fix today.',
    'Eine E-Mail sagt Ihnen, was heute zu tun ist.',
    'رسالة واحدة تخبرك بما يجب إصلاحه اليوم.',
    'Un’email ti dice cosa sistemare oggi.',
  ),
  // 30 Nov 2026: the morning brief itself in place of the four pills, which repeated the chapters' fixes
  brief: {
    title: t('Morning brief · 07:00', 'Morgenbericht · 07:00', 'الموجز الصباحي · 07:00', 'Brief del mattino · 07:00'),
    line: t(
      'What you lost and where, then the three things to do first, each with what it is worth.',
      'Was Sie verloren haben und wo, dann die drei Dinge, die zuerst zu tun sind, jeweils mit ihrem Wert.',
      'ما خسرته وأين، ثم الأمور الثلاثة التي يجب فعلها أولًا، ولكلٍّ منها قيمته.',
      'Cosa hai perso e dove, poi le tre cose da fare per prime, ciascuna con il suo valore.',
    ),
    // the card's lead: the demo hotel's last 30 days (its own month line), in place of yesterday's €52
    lead: {
      lost: t('Lost in the last 30 days', 'In den letzten 30 Tagen verloren', 'خسارة آخر 30 يومًا', 'Perso negli ultimi 30 giorni'),
      total: t('€11,228', '11.228 €', '€11,228', '11.228 €'),
      split: t(
        'Saved so far: €4,634. Still open: 13 flagged bills, €1,237 at risk.',
        'Bisher gespart: 4.634 €. Noch offen: 13 markierte Rechnungen, 1.237 € gefährdet.',
        'التوفير حتى الآن: €4,634. ما زالت مفتوحة: 13 فاتورة مُعلَّمة، €1,237 معرّضة للخطر.',
        'Risparmiati finora: 4.634 €. Ancora aperti: 13 conti segnalati, 1.237 € a rischio.',
      ),
    },
  },
  // (2 Dec 2026, the owner: "there is enough demo talk and examples in the solution pages") what the 7 AM email holds,
  // in plain words, with no demo hotel or figures; every point is one the site already makes
  email: {
    // (2 Dec 2026, the owner: the large 07:00 alone and "before service, to each manager you pick" were confusing) the
    // time reads as a sentence, "Every morning at 07:00", and the line says who gets the email and when
    when: t('Every morning at', 'Jeden Morgen um', 'كل صباح في الساعة', 'Ogni mattina alle'),
    time: '07:00',
    // (2 Dec 2026, the owner: the three columns were "not nice", start from scratch) what the email holds and who gets
    // it, in one line under the heading; no figures
    line: t(
      'What you lost, where it went and what to fix first. Sent to the managers you choose, before the day starts.',
      'Was Sie verloren haben, wohin es ging und was zuerst zu tun ist. An die Führungskräfte, die Sie auswählen, bevor der Tag beginnt.',
      'ما خسرته، وأين ذهب، وما تصلحه أولًا. تصل إلى المديرين الذين تختارهم، قبل أن يبدأ اليوم.',
      'Cosa hai perso, dove è finito e cosa sistemare per primo. Ai responsabili che scegli, prima che inizi la giornata.',
    ),
  },
  // 30 Nov 2026: "Works with the systems you already run" is now the caption over the logos (`home.works.title`)
  small: t('Read only. Nothing to install.', 'Nur lesend. Nichts zu installieren.', 'للقراءة فقط. لا شيء للتثبيت.', 'Sola lettura. Niente da installare.'),
  safe: t('Encrypted and hosted in the EU.', 'Verschlüsselt und in der EU gehostet.', 'مشفّرة ومستضافة في الاتحاد الأوروبي.', 'Cifrati e ospitati nell’UE.'),
  // the screen reader name of the moving row of logos
  systems: t('Systems Tyll works with', 'Systeme, mit denen Tyll arbeitet', 'الأنظمة التي يعمل معها Tyll', 'Sistemi con cui funziona Tyll'),
};

/** The four cards after the hero (1 Dec 2026, the owner: keep the display of the four photo cards, but not "the 4 ways
    you lose money", which looked too much like the solution pages; "switch it to something like we said before"). Where a
    kitchen's answers live, in the order a kitchen works (it buys, stores, sells and throws away): each card the place's
    name, what it knows, and where it sits and what it cannot tell you. Then one line on what Tyll does with all four. No
    links to the solution pages. */
export const sources = {
  // (1 Dec 2026, after an independent review: the first headline read as a riddle) plain and concrete
  // (2 Dec 2026, the owner: "less awkward") where the numbers live, then that nobody compares them; the line says Tyll does
  title: t(
    'Your kitchen keeps its numbers in four places. Nobody puts them side by side.',
    'Ihre Küche führt ihre Zahlen an vier Orten. Niemand legt sie nebeneinander.',
    'يحتفظ مطبخك بأرقامه في أربعة أماكن. ولا أحد يضعها جنبًا إلى جنب.',
    'La tua cucina tiene i numeri in quattro posti. Nessuno li mette uno accanto all’altro.',
  ),
  line: t(
    'Every night Tyll compares your deliveries, stock, sales and waste. By 7 AM you know what does not add up.',
    'Jede Nacht vergleicht Tyll Ihre Lieferungen, Ihren Bestand, Ihre Verkäufe und Ihren Abfall. Um 7 Uhr wissen Sie, was nicht aufgeht.',
    'كل ليلة يقارن Tyll توريداتك ومخزونك ومبيعاتك وهدرك. وفي السابعة صباحًا تعرف ما الذي لا يتطابق.',
    'Ogni notte Tyll confronta consegne, scorte, vendite e sprechi. Alle 7 sai cosa non torna.',
  ),
  // the lead-in to the 18% under the cards (it follows the last card, the bin)
  close: t('And what ends up in the bin adds up.', 'Und was im Müll landet, summiert sich.', 'وما ينتهي في سلة المهملات يتراكم.', 'E ciò che finisce nel bidone si accumula.'),
  // (2 Dec 2026, the scroll story) the name of the four steps' progress line, and the cue under the intro
  steps: t('The four places', 'Die vier Orte', 'الأماكن الأربعة', 'I quattro posti'),
  cue: t('Scroll to see each one', 'Scrollen Sie, um jeden zu sehen', 'مرّر لترى كلًّا منها', 'Scorri per vederli uno per uno'),
  // (2 Dec 2026, after the rating) one quiet way on after the fourth place: the Solutions page (no demo)
  more: t('See how Tyll handles all four', 'So geht Tyll alle vier an', 'اكتشف كيف يتعامل Tyll مع الأربعة', 'Scopri come Tyll gestisce tutti e quattro'),
  // (2 Dec 2026, the owner: "not super professional"; rewritten from scratch) each place: `title`, the problem stated as a
  // fact in the serif; `with`, one plain line on what Tyll does (each one the site already says elsewhere); `label`, the
  // place's name for the progress line and for phones
  items: [
    {
      label: t('Deliveries', 'Lieferungen', 'التوريدات', 'Consegne'),
      title: t(
        'You pay for what arrives, not for what you use.',
        'Sie bezahlen, was geliefert wird, nicht was Sie verbrauchen.',
        'تدفع ثمن ما يصل، لا ما تستخدمه.',
        'Paghi ciò che arriva, non ciò che usi.',
      ),
      with: t(
        'Tyll checks every delivery and invoice against what you ordered.',
        'Tyll prüft jede Lieferung und Rechnung gegen Ihre Bestellung.',
        'يطابق Tyll كل توريد وفاتورة مع ما طلبته.',
        'Tyll confronta ogni consegna e fattura con ciò che hai ordinato.',
      ),
    },
    {
      label: t('Stock', 'Bestand', 'المخزون', 'Scorte'),
      title: t(
        'Your stock count is out of date the day after you do it.',
        'Ihre Inventur ist am Tag danach schon veraltet.',
        'جردك للمخزون يصبح قديمًا في اليوم التالي.',
        'Il tuo inventario è già vecchio il giorno dopo.',
      ),
      with: t(
        'Tyll works out what is on the shelf every night, from sales, deliveries and logged waste.',
        'Tyll berechnet jede Nacht, was im Regal steht, aus Verkäufen, Lieferungen und erfasstem Abfall.',
        'يحسب Tyll كل ليلة ما على الرف، من المبيعات والتوريدات والهدر المسجَّل.',
        'Tyll calcola ogni notte cosa c’è sullo scaffale, da vendite, consegne e sprechi registrati.',
      ),
    },
    {
      label: t('Sales', 'Verkäufe', 'المبيعات', 'Vendite'),
      title: t(
        'The till knows what was billed, not what left the kitchen.',
        'Die Kasse kennt, was berechnet wurde, nicht was die Küche verlassen hat.',
        'يعرف الكاشير ما فُوتر، لا ما خرج من المطبخ.',
        'La cassa sa cosa è stato battuto, non cosa è uscito dalla cucina.',
      ),
      with: t(
        'Tyll checks every bill overnight against what the kitchen and bar sent.',
        'Tyll prüft jede Rechnung über Nacht gegen das, was Küche und Bar herausgegeben haben.',
        'يطابق Tyll كل فاتورة ليلًا مع ما أخرجه المطبخ والبار.',
        'Tyll confronta ogni conto di notte con ciò che cucina e bar hanno servito.',
      ),
    },
    {
      label: t('Waste', 'Abfall', 'الهدر', 'Sprechi'),
      title: t(
        'Most waste never gets written down.',
        'Der meiste Abfall wird nie notiert.',
        'معظم الهدر لا يُسجَّل أبدًا.',
        'La maggior parte degli sprechi non viene mai annotata.',
      ),
      with: t(
        'Your team logs it in two taps, and it shows up in the next morning’s brief.',
        'Ihr Team erfasst ihn mit zwei Fingertipps, und er steht im Morgenbericht des nächsten Tages.',
        'يسجّله فريقك بلمستين، فيظهر في الموجز الصباحي في اليوم التالي.',
        'Il team lo registra in due tocchi, e compare nel brief del mattino dopo.',
      ),
    },
  ],
};

/** The problem and how Tyll helps, as one short animated scene (1 Dec 2026, the owner: the paragraph and its "How Tyll
    helps" were "not nice"; "make a professional and visually appealing animation or effect that paraphrases it in a short
    and thoughtful and level up way", on white). The headline, the four places a kitchen keeps its numbers (each a word
    and where it lives), and one sentence for what Tyll does with them. */
export const scattered = {
  title: t(
    'The answers are already in your kitchen. Just not in one place.',
    'Die Antworten liegen schon in Ihrer Küche. Nur nicht an einem Ort.',
    'الإجابات موجودة بالفعل في مطبخك، لكنها ليست في مكان واحد.',
    'Le risposte sono già nella tua cucina. Solo non in un unico posto.',
  ),
  places: [
    { word: t('Sales', 'Verkäufe', 'المبيعات', 'Vendite'), where: t('in the till', 'in der Kasse', 'في الكاشير', 'nella cassa') },
    {
      word: t('Deliveries', 'Lieferungen', 'التوريدات', 'Consegne'),
      where: t('on supplier invoices', 'auf Lieferantenrechnungen', 'في فواتير الموردين', 'sulle fatture dei fornitori'),
    },
    { word: t('Stock', 'Bestand', 'المخزون', 'Scorte'), where: t('on a clipboard', 'auf dem Klemmbrett', 'على لوح الجرد', 'su un foglio di inventario') },
    { word: t('Waste', 'Abfall', 'الهدر', 'Sprechi'), where: t('in the bin', 'im Mülleimer', 'في سلة المهملات', 'nel bidone') },
  ],
  then: t(
    'Tyll puts them side by side every night. At 7 AM you know what was lost, where, and what to fix first.',
    'Tyll legt sie jede Nacht nebeneinander. Um 7 Uhr wissen Sie, was verloren ging, wo, und was Sie zuerst angehen.',
    'يضعها Tyll جنبًا إلى جنب كل ليلة. في السابعة صباحًا تعرف ما الذي ضاع، وأين، وما الذي تصلحه أولًا.',
    'Tyll li mette uno accanto all’altro ogni notte. Alle 7 sai cosa si è perso, dove e cosa sistemare per primo.',
  ),
  more: t('See how it works', 'So funktioniert es', 'اكتشف كيف يعمل', 'Scopri come funziona'),
};

/** The three numbers (30 Nov 2026, the owner's brief; kept on 1 Dec 2026, "these are good numbers", in a new layout). Each
    was opened at its source: WRAP's 18% (UK hospitality and food service, `waste.stat`), the Statistisches Bundesamt's
    1.9 million tonnes for Germany's out-of-home catering (Außer-Haus-Verpflegung, reference year 2020, in the BMEL's "Zu gut
    für die Tonne" sheet), and the hotel study behind the site's 7× (WRI and WRAP for Champions 12.3, 2018: 42 hotels, a
    benefit-cost ratio of "nearly 7:1 over a three-year time frame", kitchen food waste). `value` counts up; `before` and
    `unit` sit beside it, smaller (a word unit smaller still, on up to two lines); `said` is what a screen reader hears. */
export const stats = {
  title: t('The cost nobody puts on the menu.', 'Die Kosten, die auf keiner Karte stehen.', 'التكلفة التي لا تظهر في أي قائمة طعام.', 'Il costo che nessuno mette nel menu.'),
  items: [
    {
      value: 18,
      decimals: 0,
      before: t('', '', '', ''),
      unit: t('%', '%', '%', '%'),
      words: false,
      said: t('18%', '18 %', '18%', '18%'),
      text: t(
        'of the food bought by UK hospitality and food service is thrown away.',
        'der in Hotellerie und Gastronomie in Großbritannien gekauften Lebensmittel werden weggeworfen.',
        'من الطعام الذي يشتريه قطاع الضيافة وخدمات الطعام في المملكة المتحدة يُرمى.',
        'del cibo acquistato da ospitalità e ristorazione nel Regno Unito viene buttato.',
      ),
      source: t('WRAP, 2025', 'WRAP, 2025', 'WRAP، 2025', 'WRAP, 2025'),
      url: 'https://www.wrap.ngo/sites/default/files/2025-06/WRAP-UK-Food-Waste-and-Food-Surplus-Key-Facts-July-2025-v5.pdf',
    },
    {
      value: 1.9,
      decimals: 1,
      before: t('', '', '', ''),
      unit: t('million tonnes', 'Millionen Tonnen', 'مليون طن', 'milioni di tonnellate'),
      words: true,
      said: t('1.9 million tonnes', '1,9 Millionen Tonnen', '1.9 مليون طن', '1,9 milioni di tonnellate'),
      text: t(
        'of food thrown away every year by restaurants, canteens and caterers in Germany.',
        'Lebensmittel werfen Restaurants, Kantinen und Caterer in Deutschland jedes Jahr weg.',
        'من الطعام ترميها المطاعم والمقاصف وشركات التموين في ألمانيا كل عام.',
        'di cibo buttate ogni anno da ristoranti, mense e catering in Germania.',
      ),
      source: t('Statistisches Bundesamt, 2020', 'Statistisches Bundesamt, 2020', 'Statistisches Bundesamt، 2020', 'Statistisches Bundesamt, 2020'),
      url: 'https://zugutfuerdietonne.de/fileadmin/zgfdt/inhalt/Service/Materialdatein/7700_web_Juli_2023.pdf',
    },
    {
      value: 7,
      decimals: 0,
      before: t('~', '~', 'نحو ', '~'),
      unit: t('×', '×', '×', '×'),
      words: false,
      said: t('about 7 times', 'etwa das 7-Fache', 'نحو 7 أضعاف', 'circa 7 volte'),
      text: t(
        'back for every euro 42 hotels invested in cutting kitchen food waste, over three years.',
        'Rendite auf jeden Euro, den 42 Hotels über drei Jahre in weniger Küchenabfall investiert haben.',
        'عائدًا على كل يورو استثمره 42 فندقًا في خفض هدر المطبخ خلال ثلاث سنوات.',
        'il ritorno su ogni euro che 42 hotel hanno investito in tre anni per ridurre lo spreco in cucina.',
      ),
      source: t('WRI and WRAP for Champions 12.3, 2018', 'WRI und WRAP für Champions 12.3, 2018', 'WRI وWRAP لصالح Champions 12.3، عام 2018', 'WRI e WRAP per Champions 12.3, 2018'),
      url: 'https://champions123.org/the-business-case-for-reducing-food-loss-and-waste-hotels/',
    },
  ],
};

/** The systems section (1 Dec 2026): what works today, said as a way to start, from the FAQ's own promises (a sales
    export to start, the first morning brief within 48 hours) and the Security page's status (direct connections on the
    way) */
export const systems = {
  line: t(
    'Start with a sales export and get your first brief within 48 hours. Direct connections are on the way.',
    'Sie starten mit einem Verkaufsexport und erhalten Ihren ersten Morgenbericht innerhalb von 48 Stunden. Direkte Anbindungen folgen.',
    'ابدأ بتصدير المبيعات واحصل على أول موجز خلال 48 ساعة. الربط المباشر في الطريق.',
    'Si parte da un export delle vendite e il primo brief arriva entro 48 ore. Le connessioni dirette sono in arrivo.',
  ),
};

/** The final section (30 Nov 2026, the owner's brief): book a demo, the three promises, the free report behind a quiet
    link, and the founders' line with the way to About us */
export const finale = {
  title: t('Book a personalised demo.', 'Buchen Sie eine persönliche Demo.', 'احجز عرضًا توضيحيًا مخصصًا لك.', 'Prenota una demo personalizzata.'),
  line: t(
    '15 minutes about your kitchen, outlets and purchasing. Then a free 30-day pilot on your own data.',
    '15 Minuten über Ihre Küche, Ihre Outlets und Ihren Einkauf. Danach ein kostenloser Pilot über 30 Tage mit Ihren eigenen Daten.',
    '15 دقيقة عن مطبخك ومنافذك ومشترياتك، ثم تجربة مجانية لمدة 30 يومًا على بياناتك أنت.',
    '15 minuti sulla tua cucina, i tuoi punti vendita e i tuoi acquisti. Poi un pilota gratuito di 30 giorni sui tuoi dati.',
  ),
  ticks: [
    t('Free 30-day pilot', 'Kostenloser Pilot über 30 Tage', 'تجربة مجانية لمدة 30 يومًا', 'Pilota gratuito di 30 giorni'),
    t('Free purchasing report within 48 hours', 'Kostenloser Einkaufsbericht in 48 Stunden', 'تقرير مشتريات مجاني خلال 48 ساعة', 'Report acquisti gratuito entro 48 ore'),
    t('No savings found, nothing to pay', 'Keine Einsparung, nichts zu zahlen', 'إن لم نجد توفيرًا، فلا تدفع شيئًا', 'Nessun risparmio trovato, niente da pagare'),
  ],
  report: t(
    'Not ready for a call? Get a free purchasing report',
    'Noch nicht bereit für ein Gespräch? Holen Sie sich einen kostenlosen Einkaufsbericht',
    'لست مستعدًا لمكالمة بعد؟ احصل على تقرير مشتريات مجاني',
    'Non sei pronto per una chiamata? Ricevi un report acquisti gratuito',
  ),
  story: t('Our story', 'Unsere Geschichte', 'قصتنا', 'La nostra storia'),
};

/** The closing call to action, on the night with the wave */
/** The Solutions page's and the hotel groups page's closing lines (1 Dec 2026) */
export const closeLines = {
  solutions: t('Find out which of the four costs you most.', 'Finden Sie heraus, welcher der vier Bereiche Sie am meisten kostet.', 'اكتشف أيّ المواضع الأربعة يكلّفك أكثر.', 'Scopri quale dei quattro ti costa di più.'),
  groups: t('See how Tyll would run across your group.', 'Sehen Sie, wie Tyll in Ihrer ganzen Gruppe laufen würde.', 'شاهد كيف سيعمل Tyll في مجموعتك كلها.', 'Guarda come funzionerebbe Tyll in tutto il tuo gruppo.'),
};

export const close = {
  title: t('See it on your own numbers.', 'Sehen Sie es an Ihren eigenen Zahlen.', 'شاهده على أرقامك أنت.', 'Guardalo sui tuoi numeri.'),
  text: t(
    'A 15-minute call about your kitchen, outlets and purchasing. Then a free 30-day pilot on your own data.',
    'Ein Gespräch von 15 Minuten über Ihre Küche, Ihre Outlets und Ihren Einkauf. Danach ein kostenloser Pilot über 30 Tage mit Ihren eigenen Daten.',
    'مكالمة مدتها 15 دقيقة عن مطبخك ومنافذك ومشترياتك، ثم تجربة مجانية لمدة 30 يومًا على بياناتك أنت.',
    'Una chiamata di 15 minuti sulla tua cucina, i tuoi punti vendita e i tuoi acquisti. Poi un pilota gratuito di 30 giorni sui tuoi dati.',
  ),
};

