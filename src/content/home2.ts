// The homepage rebuilt from the owner's approved draft (2 Dec 2026: "a mixture of the Rosewood and Aman feeling ...
// professional, minimalistic, upscale ... with the start-up feel that Nory and Supy have"; the draft is
// public/drafts/home/index.html, git-ignored). Every claim is one the site already makes (FAQ, Security, How it works,
// the solution pages) or a sourced figure. No demo hotel, demo figures or demo links (the owner's rule).
import type { Locale } from '../i18n/routes';

type Text = Record<Locale, string>;
const t = (en: string, de: string, ar: string, it: string): Text => ({ en, de, ar, it });

export const hero = {
  pillTag: t('New', 'Neu', 'جديد', 'Novità'),
  pill: t(
    'Automatic ordering at 06:00, within your limits',
    'Automatische Bestellung um 06:00, innerhalb Ihrer Grenzen',
    'طلب تلقائي في السادسة صباحًا، ضمن حدودك',
    'Ordini automatici alle 06:00, entro i tuoi limiti',
  ),
  /** the headline in two lines (4 Dec 2026, the owner: lead with purchasing and food going out of date, a bit of stock,
   * not reconciliation; for hotels and restaurants, no cafés) */
  lines: {
    en: ['Order exactly what you need.', 'Use it before it expires.'],
    de: ['Genau bestellen, was Sie brauchen.', 'Verbrauchen, bevor es abläuft.'],
    ar: ['اطلب ما تحتاجه بالضبط.', 'واستخدمه قبل أن تنتهي صلاحيته.'],
    it: ['Ordina esattamente ciò che serve.', 'Usalo prima che scada.'],
  } as Record<Locale, [string, string]>,
  /** says what Tyll is */
  sub: t(
    'Tyll automates purchasing for hotels and restaurants. Every night it works out your stock from sales, deliveries and waste, flags what is about to expire and writes tomorrow’s order, ready for you to approve.',
    'Tyll automatisiert den Einkauf für Hotels und Restaurants. Jede Nacht berechnet es Ihren Bestand aus Verkäufen, Lieferungen und Abfall, zeigt, was bald abläuft, und schreibt die Bestellung für morgen, bereit zur Freigabe.',
    'يؤتمت Tyll المشتريات للفنادق والمطاعم. كل ليلة يحسب مخزونك من المبيعات والتوريدات والهدر، وينبّهك إلى ما ستنتهي صلاحيته قريبًا، ويكتب طلب الغد جاهزًا لموافقتك.',
    'Tyll automatizza gli acquisti per hotel e ristoranti. Ogni notte calcola le scorte da vendite, consegne e sprechi, segnala ciò che sta per scadere e prepara l’ordine di domani, pronto da approvare.',
  ),
  trust: [
    t('Free 30-day pilot', 'Kostenloser 30-Tage-Pilot', 'تجربة مجانية لمدة 30 يومًا', 'Pilota gratuito di 30 giorni'),
    t('Purchasing report within 48 hours', 'Einkaufsbericht in 48 Stunden', 'تقرير المشتريات خلال 48 ساعة', 'Report acquisti entro 48 ore'),
    t('No savings found, nothing to pay', 'Keine Einsparung, nichts zu zahlen', 'لا توفير، لا دفع', 'Nessun risparmio, niente da pagare'),
  ],
  photoAlt: t(
    'A restaurant kitchen at night, cooks at the pass under the heat lamps',
    'Eine Restaurantküche bei Nacht, Köche am Pass unter den Wärmelampen',
    'مطبخ مطعم ليلًا، والطهاة عند منصة التقديم تحت مصابيح التدفئة',
    'Una cucina di ristorante di notte, i cuochi al pass sotto le lampade',
  ),
  /** the card over the photograph: what Tyll checks every night (no figures) */
  card: {
    label: t('What Tyll does every night', 'Was Tyll jede Nacht erledigt', 'ما يفعله Tyll كل ليلة', 'Cosa fa Tyll ogni notte'),
    title: t('Tonight’s order', 'Bestellung heute Nacht', 'طلب الليلة', 'L’ordine di stanotte'),
    rows: [
      [t('Stock worked out', 'Bestand berechnet', 'حُسب المخزون', 'Scorte calcolate'), t('from sales and deliveries', 'aus Verkäufen und Lieferungen', 'من المبيعات والتوريدات', 'da vendite e consegne')],
      [t('Expiring items flagged', 'Ablaufendes markiert', 'نُبّه إلى ما ستنتهي صلاحيته', 'Prodotti in scadenza segnalati'), t('to use first', 'zuerst verbrauchen', 'لاستخدامه أولًا', 'da usare per primi')],
      [t('Supplier prices checked', 'Lieferantenpreise geprüft', 'فُحصت أسعار المورّدين', 'Prezzi dei fornitori controllati'), t('against what you agreed', 'gegen das Vereinbarte', 'مقابل ما اتفقت عليه', 'su quanto concordato')],
      [t('Order written', 'Bestellung geschrieben', 'كُتب الطلب', 'Ordine preparato'), t('within your limits', 'innerhalb Ihrer Grenzen', 'ضمن حدودك', 'entro i tuoi limiti')],
    ],
    ready: t('Order ready to send', 'Bestellung versandbereit', 'الطلب جاهز للإرسال', 'Ordine pronto per l’invio'),
  },
  chips: [
    t('Nothing to install', 'Nichts zu installieren', 'لا شيء لتثبيته', 'Niente da installare'),
    t('Hosted in the EU', 'In der EU gehostet', 'مستضاف في الاتحاد الأوروبي', 'Ospitato nell’UE'),
  ],
};

/** The problem on three papers (Papers.astro, 3 Dec 2026). Illustrative: kilograms only, nothing from the demo. */
export const papers = {
  title: {
    en: ['You paid for 10 kg of chicken.', 'You sold 7.'],
    de: ['Sie haben 10 kg Hähnchen bezahlt.', 'Verkauft haben Sie 7.'],
    ar: ['دفعت ثمن 10 كغ من الدجاج.', 'وبعت 7 فقط.'],
    it: ['Hai pagato 10 kg di pollo.', 'Ne hai venduti 7.'],
  } as Record<Locale, [string, string]>,
  line: t(
    'The papers that show it are already in your kitchen. Nobody lays them side by side.',
    'Die Papiere, die es zeigen, liegen schon in Ihrer Küche. Niemand legt sie nebeneinander.',
    'الأوراق التي تُظهر ذلك موجودة في مطبخك. لكن لا أحد يضعها جنبًا إلى جنب.',
    'I documenti che lo dimostrano sono già nella tua cucina. Nessuno li mette uno accanto all’altro.',
  ),
  item: t('Chicken', 'Hähnchen', 'دجاج', 'Pollo'),
  sheets: [
    { title: t('Invoice', 'Rechnung', 'الفاتورة', 'Fattura'), sub: t('From the supplier', 'Vom Lieferanten', 'من المورّد', 'Dal fornitore'), kg: t('10 kg', '10 kg', '10 كغ', '10 kg') },
    { title: t('Delivery note', 'Lieferschein', 'إشعار التسليم', 'Bolla di consegna'), sub: t('Signed at the back door', 'An der Hintertür unterschrieben', 'وُقِّع عند الباب الخلفي', 'Firmata alla porta sul retro'), kg: t('9 kg', '9 kg', '9 كغ', '9 kg') },
    { title: t('Guest bills', 'Gästerechnungen', 'حسابات الضيوف', 'Conti degli ospiti'), sub: t('What was paid for', 'Was bezahlt wurde', 'ما دُفع ثمنه', 'Ciò che è stato pagato'), kg: t('7 kg', '7 kg', '7 كغ', '7 kg') },
  ],
  gaps: [
    { kg: t('1 kg', '1 kg', '1 كغ', '1 kg'), text: t('never arrived', 'kam nie an', 'لم يصل أبدًا', 'mai arrivato') },
    { kg: t('2 kg', '2 kg', '2 كغ', '2 kg'), text: t('never reached a bill', 'kamen auf keine Rechnung', 'لم تصل إلى أي حساب', 'mai finiti su un conto') },
  ],
  note: t('An example, not a measured result.', 'Ein Beispiel, kein gemessenes Ergebnis.', 'مثال، وليس نتيجة مقيسة.', 'Un esempio, non un risultato misurato.'),
};

/**
 * What Tyll is and does, as written paragraphs (Papers.astro). `{stock:…}`, `{forecasting:…}`, `{expiry:…}` and
 * `{finance:…}` link to the four solution pages. Every sentence is one the solution pages or the FAQ already make.
 */
export const say = {
  title: t(
    'Tyll compares them every night, for everything you buy and sell.',
    'Tyll vergleicht sie jede Nacht, für alles, was Sie kaufen und verkaufen.',
    'يقارنها Tyll كل ليلة، لكل ما تشتريه وتبيعه.',
    'Tyll li confronta ogni notte, per tutto ciò che compri e vendi.',
  ),
  text: [
    t(
      'It works next to your till, your hotel system and your invoices. There is nothing to install, and it changes nothing in them.',
      'Tyll arbeitet neben Ihrer Kasse, Ihrem Hotelsystem und Ihren Rechnungen. Es gibt nichts zu installieren, und es ändert nichts darin.',
      'يعمل إلى جانب الكاشير ونظام الفندق وفواتيرك. لا شيء تثبّته، ولا يغيّر فيها شيئًا.',
      'Lavora accanto alla cassa, al gestionale dell’hotel e alle fatture. Non c’è nulla da installare e non modifica nulla al loro interno.',
    ),
    t(
      'If a delivery is short, Tyll shows the difference and can {forecasting:ask the supplier for the credit}. If food is about to expire, it tells you {expiry:while you can still cook it}. If something left the kitchen and never reached a bill, {finance:it is flagged}.',
      'Ist eine Lieferung unvollständig, zeigt Tyll die Differenz und kann {forecasting:beim Lieferanten die Gutschrift anfordern}. Läuft etwas bald ab, erfahren Sie es, {expiry:solange Sie es noch kochen können}. Hat etwas die Küche verlassen und steht auf keiner Rechnung, {finance:wird es markiert}.',
      'إذا كان التوريد ناقصًا، يُظهر Tyll الفرق ويمكنه {forecasting:أن يطلب من المورّد إشعارًا دائنًا}. وإذا اقتربت صلاحية الطعام من الانتهاء، يخبرك {expiry:وما زال بإمكانك طهيه}. وإذا خرج شيء من المطبخ ولم يصل إلى أي حساب، {finance:فإنه يُعلَّم للمراجعة}.',
      'Se una consegna è incompleta, Tyll mostra la differenza e può {forecasting:chiedere la nota di credito al fornitore}. Se qualcosa sta per scadere, ti avvisa {expiry:quando puoi ancora cucinarlo}. Se qualcosa è uscito dalla cucina e non è finito su un conto, {finance:viene segnalato}.',
    ),
    t(
      'So it also knows {stock:what is really on your shelves}, and works out what to order next. At 7 AM your managers get one email: what was lost, where, and what to do first.',
      'So weiß Tyll auch, {stock:was wirklich in Ihren Regalen steht}, und berechnet, was als Nächstes zu bestellen ist. Um 7 Uhr bekommen Ihre Führungskräfte eine E-Mail: was verloren ging, wo, und was zuerst zu tun ist.',
      'وهكذا يعرف أيضًا {stock:ما هو موجود فعلًا على رفوفك}، ويحسب ما يجب طلبه بعد ذلك. وفي السابعة صباحًا يتلقى مديروك رسالة واحدة: ما فُقد، وأين، وما يجب فعله أولًا.',
      'Così sa anche {stock:cosa c’è davvero sugli scaffali} e calcola cosa ordinare. Alle 7 i tuoi responsabili ricevono una sola email: cosa è andato perso, dove, e cosa fare per primo.',
    ),
  ],
};

export const statement = {
  label: t('For hotels and restaurants', 'Für Hotels und Restaurants', 'للفنادق والمطاعم', 'Per hotel e ristoranti'),
  lead: t(
    'Your invoices, stock, till and bin each hold part of the story.',
    'Rechnungen, Bestand, Kasse und Müll erzählen jeweils einen Teil der Geschichte.',
    'فواتيرك ومخزونك والكاشير وسلة المهملات، كلٌّ منها يروي جزءًا من القصة.',
    'Fatture, scorte, cassa e bidone raccontano ciascuno una parte della storia.',
  ),
  rest: t(
    'Nobody puts them side by side. Tyll does, every night.',
    'Niemand legt sie nebeneinander. Tyll schon, jede Nacht.',
    'لا أحد يضعها جنبًا إلى جنب. Tyll يفعل ذلك، كل ليلة.',
    'Nessuno li mette uno accanto all’altro. Tyll sì, ogni notte.',
  ),
  /** under the heading (3 Dec 2026): the second half of the statement, with what the reader gets */
  then: t(
    'Nobody puts them side by side. Tyll does, every night, and tells you at 7 AM what does not add up.',
    'Niemand legt sie nebeneinander. Tyll schon, jede Nacht, und sagt Ihnen um 7 Uhr, was nicht aufgeht.',
    'لا أحد يضعها جنبًا إلى جنب. Tyll يفعل ذلك كل ليلة، ويخبرك في السابعة صباحًا بما لا يتطابق.',
    'Nessuno li mette uno accanto all’altro. Tyll sì, ogni notte, e alle 7 ti dice cosa non torna.',
  ),
  /** the last pill of the statement's row (3 Dec 2026): where the four come together */
  tyll: t('Tyll, at 7 AM', 'Tyll, um 7 Uhr', 'Tyll، في السابعة صباحًا', 'Tyll, alle 7'),
  /** the four sources by the statement's own words */
  names: [
    t('Invoices', 'Rechnungen', 'الفواتير', 'Fatture'),
    t('Stock', 'Bestand', 'المخزون', 'Scorte'),
    t('Till', 'Kasse', 'الكاشير', 'Cassa'),
    t('Bin', 'Müll', 'سلة المهملات', 'Bidone'),
  ],
};

/**
 * The platform's four figures (3 Dec 2026, the owner: the sheets were "too condensed" and looked "too much like the
 * demo"): one thing per card, two numbers and the gap between them, set large like a magazine figure. Illustrative
 * only: kilograms and counts, no money, no venue, nothing from the demo. In card order: Stock, Purchasing, Waste,
 * Reconciliation.
 */
const kg = (n: number) => t(`${n} kg`, `${n} kg`, `${n} كغ`, `${n} kg`);
const n = (v: number) => t(`${v}`, `${v}`, `${v}`, `${v}`);
export const figures = [
  {
    what: t('Tomatoes, dry store', 'Tomaten, Trockenlager', 'طماطم، المخزن الجاف', 'Pomodori, dispensa'),
    a: { n: kg(18), label: t('Counted Monday', 'Gezählt am Montag', 'جُرد يوم الاثنين', 'Contato lunedì') },
    b: { n: kg(3), label: t('On the shelf tonight', 'Heute Abend im Regal', 'على الرف الليلة', 'Sullo scaffale stasera') },
    tag: t('Order today', 'Heute bestellen', 'اطلب اليوم', 'Ordina oggi'),
  },
  {
    what: t('Salmon, this morning’s delivery', 'Lachs, Lieferung von heute Morgen', 'سلمون، توريد هذا الصباح', 'Salmone, consegna di stamattina'),
    a: { n: kg(6), label: t('Invoiced', 'Berechnet', 'في الفاتورة', 'Fatturato') },
    b: { n: kg(5), label: t('Delivered', 'Geliefert', 'المُسلَّم', 'Consegnato') },
    tag: t('1 kg short', '1 kg fehlt', 'ينقص 1 كغ', 'Manca 1 kg'),
  },
  {
    what: t('Bread, end of day', 'Brot, Tagesende', 'خبز، نهاية اليوم', 'Pane, fine giornata'),
    a: { n: kg(4), label: t('Thrown away', 'Weggeworfen', 'رُمي', 'Buttato') },
    b: { n: kg(0), label: t('Written down', 'Notiert', 'مُسجَّل', 'Annotato') },
    tag: t('Not logged', 'Nicht erfasst', 'غير مُسجَّل', 'Non registrato'),
  },
  {
    what: t('Dessert, table 12', 'Dessert, Tisch 12', 'حلوى، طاولة 12', 'Dolce, tavolo 12'),
    a: { n: n(1), label: t('Sent from the kitchen', 'Aus der Küche', 'خرج من المطبخ', 'Uscito dalla cucina') },
    b: { n: n(0), label: t('On the bill', 'Auf der Rechnung', 'على الفاتورة', 'Sul conto') },
    tag: t('Not billed', 'Nicht berechnet', 'لم تُحتسب', 'Non battuto'),
  },
];

/**
 * The scrolling cards' statistics (3 Dec 2026), each with its chart in CardChart.astro: `from` is where the number starts
 * counting. Stock, Purchasing and Reconciliation are illustrative (`example`); Waste is WRAP's sourced 18% (`waste.stat`
 * in home-page.ts). No money, nothing from the demo.
 */
export const example = t('Example', 'Beispiel', 'مثال', 'Esempio');
export const cardStats = [
  {
    what: t('Tomatoes, since the last count', 'Tomaten, seit der letzten Zählung', 'طماطم، منذ آخر جرد', 'Pomodori, dall’ultimo inventario'),
    from: 18,
    n: kg(3),
    label: t('left on the shelf. The count sheet still says 18.', 'noch im Regal. Auf der Zählliste stehen 18.', 'متبقية على الرف. وورقة الجرد ما زالت تقول 18.', 'rimasti sullo scaffale. Il foglio dice ancora 18.'),
  },
  {
    what: t('Salmon, this morning’s delivery', 'Lachs, Lieferung von heute Morgen', 'سلمون، توريد هذا الصباح', 'Salmone, consegna di stamattina'),
    from: 0,
    n: kg(1),
    label: t('invoiced, never delivered: 5 of 6 arrived.', 'berechnet, nie geliefert: 5 von 6 kamen an.', 'في الفاتورة ولم يُسلَّم: وصل 5 من 6.', 'fatturato, mai consegnato: ne sono arrivati 5 su 6.'),
  },
  null,
  {
    what: t('Last night’s bills', 'Die Rechnungen der letzten Nacht', 'حسابات الليلة الماضية', 'I conti di ieri sera'),
    from: 60,
    n: t('1', '1', '1', '1'),
    label: t('of 60 bills is worth a look: a dessert was served, never billed.', 'von 60 Rechnungen ist auffällig: ein Dessert serviert, nie berechnet.', 'من 60 حسابًا يستحق النظر: حلوى قُدّمت ولم تُحتسب.', 'conto su 60 è da guardare: un dolce servito, mai battuto.'),
  },
];

/**
 * What each scrolling card explains (3 Dec 2026, the owner: "not enough information ... of the problem we are trying to
 * fix and how we fix it", then "Yes, add it" inside the scroll): the problem, why it goes unseen, what Tyll does. Every
 * claim is one the solution pages or the FAQ already make. Same order as `figures`.
 */
export const explain = [
  {
    title: t('Your stock count is out of date the day after you do it.', 'Ihre Inventur ist am Tag danach schon veraltet.', 'جردك للمخزون يصبح قديمًا في اليوم التالي.', 'Il tuo inventario è già vecchio il giorno dopo.'),
    why: t(
      'Every sale, delivery and thrown-away box changes the shelf, but not the count sheet. So the next order is a guess, and something runs out.',
      'Jeder Verkauf, jede Lieferung und jeder Wurf in den Müll ändert das Regal, aber nicht die Zählliste. Also wird die nächste Bestellung geschätzt, und etwas geht aus.',
      'كل عملية بيع وكل توريد وكل ما يُرمى يغيّر الرف، لكنه لا يغيّر ورقة الجرد. فيصبح الطلب التالي تخمينًا، وينفد شيء ما.',
      'Ogni vendita, ogni consegna e ogni scarto cambiano lo scaffale, ma non il foglio dell’inventario. Così il prossimo ordine è una stima, e qualcosa finisce.',
    ),
    does: t(
      'Tyll works out your stock every night from sales, deliveries and logged waste. What runs out before the next delivery shows first.',
      'Tyll berechnet Ihren Bestand jede Nacht aus Verkäufen, Lieferungen und erfasstem Abfall. Was vor der nächsten Lieferung ausgeht, steht oben.',
      'يحسب Tyll مخزونك كل ليلة من المبيعات والتوريدات والهدر المسجَّل. وما سينفد قبل التوريد التالي يظهر أولًا.',
      'Tyll calcola le scorte ogni notte da vendite, consegne e sprechi registrati. Ciò che finisce prima della prossima consegna compare per primo.',
    ),
  },
  {
    title: t('You pay for what is invoiced, not for what arrives.', 'Sie bezahlen, was berechnet wird, nicht was ankommt.', 'تدفع ثمن ما في الفاتورة، لا ما يصل.', 'Paghi ciò che è fatturato, non ciò che arriva.'),
    why: t(
      'The delivery note goes in a folder and the invoice goes to accounting. Nobody compares the two, so the missing kilo is paid for.',
      'Der Lieferschein kommt in einen Ordner, die Rechnung in die Buchhaltung. Niemand vergleicht beide, also wird das fehlende Kilo bezahlt.',
      'يذهب إشعار التسليم إلى ملف والفاتورة إلى المحاسبة. لا أحد يقارن بينهما، فيُدفع ثمن الكيلو الناقص.',
      'La bolla finisce in una cartella e la fattura in contabilità. Nessuno le confronta, così il chilo mancante viene pagato.',
    ),
    does: t(
      'Tyll compares order, delivery and invoice every time and can ask the supplier for the credit. It also works out what to order next.',
      'Tyll vergleicht jedes Mal Bestellung, Lieferung und Rechnung und kann beim Lieferanten die Gutschrift anfordern. Und es berechnet die nächste Bestellung.',
      'يقارن Tyll الطلب والتوريد والفاتورة في كل مرة، ويمكنه أن يطلب من المورّد إشعارًا دائنًا. ويحسب أيضًا ما يجب طلبه بعد ذلك.',
      'Tyll confronta ogni volta ordine, consegna e fattura e può chiedere la nota di credito al fornitore. Calcola anche cosa ordinare dopo.',
    ),
  },
  {
    title: t('Most waste never gets written down.', 'Der meiste Abfall wird nie notiert.', 'معظم الهدر لا يُسجَّل أبدًا.', 'La maggior parte degli sprechi non viene mai annotata.'),
    why: t(
      'In the middle of service nobody stops to note what goes in the bin. So nobody knows what it costs, or what to buy less of.',
      'Mitten im Service notiert niemand, was im Müll landet. Also weiß niemand, was es kostet und wovon man weniger kaufen sollte.',
      'في ذروة الخدمة لا يتوقف أحد ليدوّن ما يُرمى. فلا يعرف أحد كم يكلّف ذلك، ولا ما الذي يجب شراؤه أقل.',
      'In pieno servizio nessuno si ferma ad annotare cosa finisce nel bidone. Così nessuno sa quanto costa, né cosa comprare di meno.',
    ),
    does: t(
      'Your team logs it in two taps, with its cost. And Tyll shows what is about to expire while you can still cook it.',
      'Ihr Team erfasst es mit zwei Fingertipps, samt Kosten. Und Tyll zeigt, was bald abläuft, solange Sie es noch kochen können.',
      'يسجّله فريقك بلمستين مع تكلفته. ويُظهر Tyll ما توشك صلاحيته على الانتهاء وما زال بإمكانك طهيه.',
      'Il team lo registra in due tocchi, con il costo. E Tyll mostra cosa sta per scadere quando puoi ancora cucinarlo.',
    ),
  },
  {
    title: t('The till knows what was billed, not what left the kitchen.', 'Die Kasse kennt, was berechnet wurde, nicht was die Küche verlassen hat.', 'يعرف الكاشير ما فُوتر، لا ما خرج من المطبخ.', 'La cassa sa cosa è stato battuto, non cosa è uscito dalla cucina.'),
    why: t(
      'Kitchen tickets and bills sit apart, and no manager can check every one. A dish that never reached a bill is simply gone.',
      'Küchenbons und Rechnungen liegen getrennt, und niemand kann alle prüfen. Ein Gericht, das auf keiner Rechnung steht, ist einfach weg.',
      'تذاكر المطبخ والحسابات منفصلة، ولا يستطيع أي مدير فحصها كلها. والطبق الذي لم يصل إلى أي حساب يضيع ببساطة.',
      'Comande e conti stanno separati, e nessun responsabile può controllarli tutti. Un piatto mai finito su un conto è semplicemente perso.',
    ),
    does: t(
      'Tyll checks every bill overnight against what the kitchen and bar sent, and shows you only the ones worth a look.',
      'Tyll prüft jede Rechnung über Nacht gegen das, was Küche und Bar herausgegeben haben, und zeigt Ihnen nur die auffälligen.',
      'يطابق Tyll كل حساب ليلًا مع ما أخرجه المطبخ والبار، ويعرض لك فقط ما يستحق النظر.',
      'Tyll confronta ogni conto di notte con ciò che cucina e bar hanno servito, e ti mostra solo quelli da guardare.',
    ),
  },
];

/** beside the questions (3 Dec 2026): for a reader not ready for a call, a direct line; the FAQ's own 24-hour promise */
export const ask = {
  title: t('Rather ask by email?', 'Lieber per E-Mail fragen?', 'تفضّل السؤال عبر البريد؟', 'Preferisci chiedere via email?'),
  text: t('Write to us and you get a reply within 24 hours.', 'Schreiben Sie uns, Sie bekommen innerhalb von 24 Stunden eine Antwort.', 'راسلنا وستحصل على رد خلال 24 ساعة.', 'Scrivici e ricevi una risposta entro 24 ore.'),
};

/**
 * A small, quiet subsection above the questions (4 Dec 2026, the owner's brief): hospitality is short of people. English
 * word for word from the brief; German, Arabic and Italian are drafts for review. No dashes as punctuation. The figure:
 * "Sixty-nine per cent of chefs report that they often or always think about leaving their current role", The Chefs'
 * Intention to Leave: Global Survey Report (January 2026), Bournemouth University with The Burnt Chef Project, 460 chefs
 * worldwide, as reported on Hospitality Net (checked 4 Dec 2026).
 */
export const shortage = {
  label: t('A global problem', 'Ein weltweites Problem', 'مشكلة عالمية', 'Un problema globale'),
  title: t(
    'Fewer people want to work in hospitality.',
    'Immer weniger Menschen wollen in der Gastronomie arbeiten.',
    'عدد أقل من الناس يريد العمل في الضيافة.',
    'Sempre meno persone vogliono lavorare nell’ospitalità.',
  ),
  text: t(
    'Hotels and restaurants everywhere are short of staff, and many who stay are thinking of leaving. The ones left carry the extra work, often late at night.',
    'Hotels und Restaurants fehlt überall Personal, und viele, die bleiben, denken ans Aufhören. Wer bleibt, trägt die Mehrarbeit, oft spät in der Nacht.',
    'تعاني الفنادق والمطاعم في كل مكان من نقص في الموظفين، وكثير ممن بقوا يفكرون في المغادرة. ومن بقي يتحمّل العمل الإضافي، غالبًا في وقت متأخر من الليل.',
    'Hotel e ristoranti ovunque sono a corto di personale, e molti di quelli che restano pensano di andarsene. Chi resta si fa carico del lavoro in più, spesso a tarda notte.',
  ),
  tyll: t(
    'Tyll takes over the stock and purchasing work, so your team can focus on guests.',
    'Tyll übernimmt die Arbeit rund um Bestand und Einkauf, damit sich Ihr Team auf die Gäste konzentrieren kann.',
    'يتولى Tyll أعمال المخزون والمشتريات، ليتفرغ فريقك للضيوف.',
    'Tyll si occupa del lavoro su scorte e acquisti, così il tuo team può pensare agli ospiti.',
  ),
  source: t(
    '69% of chefs regularly consider leaving their job · Global chef survey, 2026',
    '69% der Köche denken regelmäßig ans Kündigen · Globale Köche-Umfrage, 2026',
    '69% من الطهاة يفكرون باستمرار في ترك عملهم · استطلاع عالمي للطهاة، 2026',
    'Il 69% degli chef pensa spesso di lasciare il lavoro · Sondaggio globale tra chef, 2026',
  ),
  url: 'https://www.hospitalitynet.org/opinion/4130720.html',
};

/** the questions' second column: what happens after the call (the booking page's own steps, `book.next`) */
export const after = {
  title: t('After you book', 'Nach der Buchung', 'بعد الحجز', 'Dopo la prenotazione'),
};

/**
 * The scrolling cards' stories (3 Dec 2026, the owner: "change it completely as long as it is a 10" for looks, for
 * convincing a manager or owner, and for reading effortlessly): each chart plays the loss and then Tyll's catch lands on
 * it (`note`); under it one sentence for the problem and one line for what Tyll does. Illustrative (marked `example`),
 * kilograms and counts only, nothing from the demo; every Tyll line is one the solution pages or the FAQ already make.
 */
export const story = [
  {
    what: t('Tomatoes, dry store', 'Tomaten, Trockenlager', 'طماطم، المخزن الجاف', 'Pomodori, dispensa'),
    n: kg(3),
    cap: t('left. The sheet still says 18.', 'übrig. Auf der Liste stehen noch 18.', 'متبقية. والورقة ما زالت تقول 18.', 'rimasti. Il foglio dice ancora 18.'),
    note: t('Order 15 kg today', '15 kg bestellen', 'اطلب 15 كغ اليوم', 'Ordina 15 kg oggi'),
    title: t('Your stock count is out of date the day after you do it.', 'Ihre Inventur ist am Tag danach schon veraltet.', 'جردك للمخزون يصبح قديمًا في اليوم التالي.', 'Il tuo inventario è già vecchio il giorno dopo.'),
    tyll: t(
      'Tyll works out your stock every night and tells you what to order.',
      'Tyll berechnet Ihren Bestand jede Nacht und sagt Ihnen, was zu bestellen ist.',
      'يحسب Tyll مخزونك كل ليلة ويخبرك بما يجب طلبه.',
      'Tyll calcola le scorte ogni notte e ti dice cosa ordinare.',
    ),
  },
  {
    what: t('Salmon, this morning’s delivery', 'Lachs, Lieferung von heute Morgen', 'سلمون، توريد هذا الصباح', 'Salmone, consegna di stamattina'),
    n: kg(1),
    cap: t('invoiced, never delivered.', 'berechnet, nie geliefert.', 'في الفاتورة ولم يُسلَّم.', 'fatturato, mai consegnato.'),
    note: t('Credit requested', 'Gutschrift angefordert', 'طُلب إشعار دائن', 'Nota di credito richiesta'),
    title: t('You pay for what is invoiced, not for what arrives.', 'Sie bezahlen, was berechnet wird, nicht was ankommt.', 'تدفع ثمن ما في الفاتورة، لا ما يصل.', 'Paghi ciò che è fatturato, non ciò che arriva.'),
    tyll: t(
      'Tyll checks every delivery against its invoice and asks the supplier for the credit.',
      'Tyll prüft jede Lieferung gegen ihre Rechnung und fordert beim Lieferanten die Gutschrift an.',
      'يطابق Tyll كل توريد مع فاتورته ويطلب من المورّد إشعارًا دائنًا.',
      'Tyll confronta ogni consegna con la sua fattura e chiede la nota di credito al fornitore.',
    ),
  },
  {
    what: t('Cold room, use-by dates', 'Kühlraum, Verbrauchsdaten', 'غرفة التبريد، تواريخ الصلاحية', 'Cella frigo, date di scadenza'),
    n: t('2 L', '2 L', '2 ل', '2 L'),
    cap: t('of cream expire tomorrow.', 'Sahne laufen morgen ab.', 'من الكريمة تنتهي صلاحيتها غدًا.', 'di panna scadono domani.'),
    note: t('Use it today', 'Heute verwenden', 'استخدمها اليوم', 'Usala oggi'),
    title: t('Food expires before anyone notices.', 'Lebensmittel laufen ab, bevor es jemand merkt.', 'ينتهي الطعام قبل أن يلاحظ أحد.', 'Il cibo scade prima che qualcuno se ne accorga.'),
    tyll: t(
      'Tyll shows what is about to expire while you can still cook it. Waste is logged in two taps.',
      'Tyll zeigt, was bald abläuft, solange Sie es noch kochen können. Abfall wird mit zwei Fingertipps erfasst.',
      'يُظهر Tyll ما توشك صلاحيته على الانتهاء وما زال بإمكانك طهيه. ويُسجَّل الهدر بلمستين.',
      'Tyll mostra cosa sta per scadere quando puoi ancora cucinarlo. Gli sprechi si registrano in due tocchi.',
    ),
  },
  {
    what: t('Last night’s bills', 'Die Rechnungen der letzten Nacht', 'حسابات الليلة الماضية', 'I conti di ieri sera'),
    n: t('1', '1', '1', '1'),
    cap: t('of 60 bills needs a look.', 'von 60 Rechnungen braucht einen Blick.', 'من 60 حسابًا يحتاج إلى نظرة.', 'conto su 60 va controllato.'),
    note: t('Dessert sent, not billed', 'Dessert raus, nicht berechnet', 'حلوى خرجت ولم تُحتسب', 'Dolce uscito, non battuto'),
    title: t('The till knows what was billed, not what left the kitchen.', 'Die Kasse kennt, was berechnet wurde, nicht was die Küche verlassen hat.', 'يعرف الكاشير ما فُوتر، لا ما خرج من المطبخ.', 'La cassa sa cosa è stato battuto, non cosa è uscito dalla cucina.'),
    tyll: t(
      'Tyll checks every bill overnight against what the kitchen sent, and shows you only the ones worth a look.',
      'Tyll prüft jede Rechnung über Nacht gegen das, was die Küche herausgegeben hat, und zeigt Ihnen nur die auffälligen.',
      'يطابق Tyll كل حساب ليلًا مع ما أخرجه المطبخ، ويعرض لك فقط ما يستحق النظر.',
      'Tyll confronta ogni conto di notte con ciò che è uscito dalla cucina e ti mostra solo quelli da guardare.',
    ),
  },
];

/** The charts' own labels (3 Dec 2026): where the line starts and ends, the bars' key, what the rows and the grid are. */
export const chartLabels = [
  [t('Last count', 'Letzte Zählung', 'آخر جرد', 'Ultimo inventario'), t('Tonight', 'Heute Abend', 'الليلة', 'Stasera')],
  [t('Invoiced', 'Berechnet', 'في الفاتورة', 'Fatturato'), t('Delivered', 'Geliefert', 'المُسلَّم', 'Consegnato')],
  [t('Days left before the use-by date', 'Tage bis zum Verbrauchsdatum', 'الأيام المتبقية قبل تاريخ الصلاحية', 'Giorni prima della scadenza')],
  [t('60 bills, checked overnight', '60 Rechnungen, über Nacht geprüft', '60 حسابًا فُحصت ليلًا', '60 conti, controllati di notte')],
];

/** The platform's left side (3 Dec 2026, the owner: the slogan beside the cards did not belong to them): one heading,
 * then each place with its problem in a few words, as the index of the card beside it; the card's own labels. */
export const index = {
  title: t(
    'Where your kitchen loses money, and how Tyll stops it.',
    'Wo Ihre Küche Geld verliert, und wie Tyll es stoppt.',
    'أين يخسر مطبخك المال، وكيف يوقف Tyll ذلك.',
    'Dove la tua cucina perde denaro, e come Tyll lo ferma.',
  ),
  short: [
    t('The count is already out of date', 'Die Inventur ist schon veraltet', 'الجرد أصبح قديمًا', 'L’inventario è già vecchio'),
    t('Paying for what never arrived', 'Bezahlt, aber nie geliefert', 'تدفع ثمن ما لم يصل', 'Paghi ciò che non è mai arrivato'),
    t('Food that expires unseen', 'Ware, die unbemerkt abläuft', 'طعام تنتهي صلاحيته دون أن يُلاحَظ', 'Cibo che scade inosservato'),
    t('Dishes that never reach a bill', 'Gerichte, die nie auf die Rechnung kommen', 'أطباق لا تصل إلى أي حساب', 'Piatti che non finiscono mai sul conto'),
  ],
  why: t('Why it happens', 'Warum es passiert', 'لماذا يحدث', 'Perché succede'),
  does: t('What Tyll does', 'Was Tyll tut', 'ما يفعله Tyll', 'Cosa fa Tyll'),
};

/**
 * The homepage kept short (4 Dec 2026, the owner: visitors come for the solution more than the problem, "keep it short
 * and simple", "less is more"): the problem as one chart, WRAP's sourced 18% as 100 kg with the 18 kg thrown away marked,
 * and one solution, stock and purchasing, briefly, with the way to both pages.
 */
export const lean = {
  prob: {
    title: t(
      'Almost a fifth of the food a kitchen buys ends up in the bin.',
      'Fast ein Fünftel der Lebensmittel, die eine Küche kauft, landet im Müll.',
      'ما يقارب خُمس الطعام الذي يشتريه المطبخ ينتهي في سلة المهملات.',
      'Quasi un quinto del cibo che una cucina compra finisce nel bidone.',
    ),
    line: t(
      'Orders are written from memory and a walk through the store. Kitchens buy too much, and food goes out of date on the shelf before anyone uses it.',
      'Bestellungen entstehen aus dem Gedächtnis und einem Gang durchs Lager. Küchen kaufen zu viel, und Lebensmittel laufen im Regal ab, bevor sie jemand verbraucht.',
      'تُكتب الطلبات من الذاكرة وجولة في المخزن. فتشتري المطابخ أكثر من حاجتها، وتنتهي صلاحية الطعام على الرف قبل أن يستخدمه أحد.',
      'Gli ordini si fanno a memoria e con un giro in magazzino. Le cucine comprano troppo, e il cibo scade sullo scaffale prima che qualcuno lo usi.',
    ),
    bought: t('For every 100 kg bought', 'Von 100 kg eingekauft', 'من كل 100 كغ تُشترى', 'Ogni 100 kg comprati'),
    binned: t('18 kg thrown away', '18 kg weggeworfen', '18 كغ تُرمى', '18 kg buttati'),
    source: t(
      'Source: WRAP 2025, UK hospitality and food service',
      'Quelle: WRAP 2025, Hotellerie und Gastronomie in Großbritannien',
      'المصدر: WRAP 2025، قطاع الضيافة وخدمات الطعام في المملكة المتحدة',
      'Fonte: WRAP 2025, ospitalità e ristorazione nel Regno Unito',
    ),
  },
  sol: {
    title: t(
      'Tomorrow’s order, written overnight.',
      'Die Bestellung für morgen, über Nacht geschrieben.',
      'طلب الغد، يُكتب أثناء الليل.',
      'L’ordine di domani, pronto durante la notte.',
    ),
    text: t(
      'Every night Tyll works out your stock from sales, deliveries and logged waste, so nobody has to count it. By morning the order is written for what runs out before the next delivery, and anything close to its date is flagged to use first. Approve the order, or let Tyll send it to your suppliers at 06:00 within limits you set.',
      'Jede Nacht berechnet Tyll Ihren Bestand aus Verkäufen, Lieferungen und erfasstem Abfall, ohne dass jemand zählen muss. Am Morgen steht die Bestellung für alles, was vor der nächsten Lieferung ausgeht, und was bald abläuft, ist zum Verbrauchen markiert. Geben Sie die Bestellung frei, oder Tyll sendet sie um 06:00 innerhalb Ihrer Grenzen an Ihre Lieferanten.',
      'كل ليلة يحسب Tyll مخزونك من المبيعات والتوريدات والهدر المسجَّل، فلا يحتاج أحد إلى عدّه. وفي الصباح يكون الطلب مكتوبًا لكل ما سينفد قبل التوريد التالي، وما اقتربت صلاحيته من الانتهاء مُعلَّم لاستخدامه أولًا. وافق على الطلب، أو دع Tyll يرسله إلى مورّديك في السادسة صباحًا ضمن حدودك.',
      'Ogni notte Tyll calcola le scorte da vendite, consegne e sprechi registrati, senza che nessuno debba contarle. Al mattino l’ordine è pronto per tutto ciò che finisce prima della prossima consegna, e ciò che sta per scadere è segnalato, da usare per primo. Approvi l’ordine, o Tyll lo invia ai fornitori alle 06:00 entro i tuoi limiti.',
    ),
    /** the drawing's note (4 Dec 2026): illustrative counts only */
    left: t('Eggs: 3 left', 'Eier: noch 3', 'البيض: بقي 3', 'Uova: ne restano 3'),
    order: t('Order 60 today', 'Heute 60 bestellen', 'اطلب 60 اليوم', 'Ordina 60 oggi'),
    /** the order beside it (4 Dec 2026, the owner: replace the egg drawing with something more professional).
     *  Illustrative counts only: no money, no demo hotel, no supplier names. */
    po: {
      label: t('Example of an order Tyll writes overnight', 'Beispiel einer Bestellung, die Tyll über Nacht schreibt', 'مثال على طلب يكتبه Tyll أثناء الليل', 'Esempio di un ordine che Tyll prepara durante la notte'),
      title: t('Tomorrow’s order', 'Bestellung für morgen', 'طلب الغد', 'L’ordine di domani'),
      meta: t('Written at 02:14 · 3 suppliers', 'Geschrieben um 02:14 · 3 Lieferanten', 'كُتب في 02:14 · 3 مورّدين', 'Preparato alle 02:14 · 3 fornitori'),
      status: t('Sends at 06:00', 'Versand um 06:00', 'يُرسل في 06:00', 'Invio alle 06:00'),
      groups: [
        {
          name: t('Fresh produce', 'Obst und Gemüse', 'الخضار والفواكه', 'Frutta e verdura'),
          rows: [
            { item: t('Tomatoes', 'Tomaten', 'طماطم', 'Pomodori'), why: t('Runs out Thursday', 'Reicht bis Donnerstag', 'تنفد يوم الخميس', 'Finiscono giovedì'), qty: t('12 kg', '12 kg', '12 كغ', '12 kg') },
            { item: t('Lemons', 'Zitronen', 'ليمون', 'Limoni'), why: t('Runs out Friday', 'Reicht bis Freitag', 'تنفد يوم الجمعة', 'Finiscono venerdì'), qty: t('4 kg', '4 kg', '4 كغ', '4 kg') },
          ],
        },
        {
          name: t('Dairy and eggs', 'Milchprodukte und Eier', 'الألبان والبيض', 'Latticini e uova'),
          rows: [
            { item: t('Eggs', 'Eier', 'بيض', 'Uova'), why: t('3 left', 'Noch 3', 'بقي 3', 'Ne restano 3'), qty: t('60', '60', '60', '60') },
            { item: t('Cream', 'Sahne', 'كريمة', 'Panna'), why: t('2 L expire tomorrow', '2 l laufen morgen ab', 'لتران تنتهي صلاحيتهما غدًا', '2 l scadono domani'), qty: t('0', '0', '0', '0'), flag: t('Use first', 'Zuerst verbrauchen', 'استخدمه أولًا', 'Da usare prima') },
          ],
        },
        {
          name: t('Bakery', 'Bäckerei', 'المخبز', 'Panetteria'),
          rows: [
            { item: t('Brioche buns', 'Brioche-Brötchen', 'خبز بريوش', 'Panini brioche'), why: t('Event on Saturday', 'Veranstaltung am Samstag', 'مناسبة يوم السبت', 'Evento sabato'), qty: t('40', '40', '40', '40') },
          ],
        },
      ],
      limits: t('Within your limits', 'Innerhalb Ihrer Grenzen', 'ضمن حدودك', 'Entro i tuoi limiti'),
      approve: t('Approve', 'Freigeben', 'وافق', 'Approva'),
      example: t('Example order', 'Beispielbestellung', 'طلب للتوضيح', 'Ordine di esempio'),
    },
  },
};

export const platform = {
  title: t('One brief at 7 AM. Four places checked.', 'Ein Bericht um 7 Uhr. Vier Orte geprüft.', 'موجز واحد في السابعة صباحًا. أربعة أماكن تُفحص.', 'Un brief alle 7. Quattro posti controllati.'),
  all: t('All solutions', 'Alle Lösungen', 'كل الحلول', 'Tutte le soluzioni'),
  /** under the platform's heading (3 Dec 2026) */
  line: t(
    'Each morning Tyll tells you the one thing in each place that does not add up.',
    'Jeden Morgen zeigt Tyll Ihnen an jedem Ort das eine, was nicht aufgeht.',
    'كل صباح يخبرك Tyll في كل مكان بالشيء الذي لا يتطابق.',
    'Ogni mattina Tyll ti mostra, in ogni posto, la cosa che non torna.',
  ),
  tabs: t('The platform', 'Die Plattform', 'المنصة', 'La piattaforma'),
  explore: t('Explore', 'Mehr zu', 'اكتشف', 'Scopri'),
};

/** the small labels inside the platform cards' drawings (2 Dec 2026) */
export const viz = {
  counted: t('Counted', 'Gezählt', 'المعدود', 'Contato'),
  now: t('On the shelf now', 'Jetzt im Regal', 'على الرف الآن', 'Sullo scaffale ora'),
  ordered: t('Ordered', 'Bestellt', 'المطلوب', 'Ordinato'),
  delivered: t('Delivered', 'Geliefert', 'المُسلَّم', 'Consegnato'),
  logged: t('Logged', 'Erfasst', 'المسجَّل', 'Registrato'),
  binned: t('Thrown away', 'Weggeworfen', 'المرمي', 'Buttato'),
  sent: t('Sent out', 'Herausgegeben', 'ما خرج', 'Uscito'),
  billed: t('Billed', 'Berechnet', 'المفوتر', 'Battuto'),
};

export const results = {
  title: t('What waste costs, and how fast you can start.', 'Was Abfall kostet, und wie schnell Sie starten.', 'كم يكلّف الهدر، وكم بسرعة تبدأ.', 'Quanto costa lo spreco, e quanto in fretta inizi.'),
  report: t(
    'to your free purchasing report, from one month of sales.',
    'bis zu Ihrem kostenlosen Einkaufsbericht, aus einem Monat Verkäufen.',
    'حتى تقرير المشتريات المجاني، من مبيعات شهر واحد.',
    'per il tuo report acquisti gratuito, da un mese di vendite.',
  ),
  hours: t('48 h', '48 Std.', '48 ساعة', '48 ore'),
  pilot: t(
    'free pilot on your own data. No savings found, nothing to pay.',
    'kostenloser Pilot mit Ihren eigenen Daten. Keine Einsparung, nichts zu zahlen.',
    'تجربة مجانية على بياناتك. لا توفير، لا دفع.',
    'pilota gratuito sui tuoi dati. Nessun risparmio, niente da pagare.',
  ),
  days: t('30 days', '30 Tage', '30 يومًا', '30 giorni'),
  /** the small labels inside the drawings */
  spent: t('€1 in', '1 € rein', '1 يورو', '1 € investito'),
  got: t('~€7 back', '~7 € zurück', 'نحو 7 يورو عائدًا', '~7 € di ritorno'),
  call: t('Call', 'Gespräch', 'المكالمة', 'Chiamata'),
  report2: t('Report', 'Bericht', 'التقرير', 'Report'),
};

export const steps = {
  title: t('From one call to your first morning brief.', 'Vom ersten Gespräch zum ersten Morgenbericht.', 'من مكالمة واحدة إلى أول موجز صباحي.', 'Da una chiamata al tuo primo brief del mattino.'),
  /** a small interface chip under each step's number */
  chips: [
    t('Tue · 11:00 · 15 min', 'Di · 11:00 · 15 Min.', 'الثلاثاء · 11:00 · 15 دقيقة', 'Mar · 11:00 · 15 min'),
    t('Purchasing report · PDF', 'Einkaufsbericht · PDF', 'تقرير المشتريات · PDF', 'Report acquisti · PDF'),
    t('POS connected · read only', 'Kasse verbunden · nur lesend', 'نقطة البيع متصلة · للقراءة فقط', 'Cassa collegata · sola lettura'),
    t('07:00 · Morning brief', '07:00 · Morgenbericht', '07:00 · الموجز الصباحي', '07:00 · Brief del mattino'),
  ],
};

export const voice = {
  /** in Giulio's own voice, from the story on the How it works and About pages */
  quote: t(
    'I closed the night by hand at a hotel in Zürich, 45 to 60 minutes every night, comparing totals. What leaks never shows in a total. That became Tyll.',
    'Ich habe in einem Hotel in Zürich die Nacht von Hand abgeschlossen, 45 bis 60 Minuten jede Nacht, Summen verglichen. Was verloren geht, zeigt keine Summe. Daraus wurde Tyll.',
    'كنت أُغلق حسابات الليل يدويًا في فندق في زيورخ، من 45 إلى 60 دقيقة كل ليلة، أقارن المجاميع. ما يتسرّب لا يظهر أبدًا في المجموع. ومن هنا وُلد Tyll.',
    'Chiudevo la notte a mano in un hotel di Zurigo, dai 45 ai 60 minuti ogni notte, confrontando i totali. Ciò che si perde non compare mai in un totale. Così è nato Tyll.',
  ),
  team: t('Built by a team of four in Berlin.', 'Gebaut von einem Team aus vier Leuten in Berlin.', 'بناه فريق من أربعة أشخاص في برلين.', 'Costruito da un team di quattro persone a Berlino.'),
  meet: t('Meet the team', 'Das Team', 'تعرّف إلى الفريق', 'Conosci il team'),
};

export const safe = {
  title: t('Your data stays yours.', 'Ihre Daten bleiben Ihre.', 'بياناتك تبقى ملكك.', 'I tuoi dati restano tuoi.'),
  cards: [
    [t('Read only', 'Nur lesend', 'للقراءة فقط', 'Sola lettura'), t('Tyll reads your systems and changes nothing in them.', 'Tyll liest Ihre Systeme und ändert nichts daran.', 'يقرأ Tyll أنظمتك ولا يغيّر فيها شيئًا.', 'Tyll legge i tuoi sistemi e non vi cambia nulla.')],
    [t('Encrypted, hosted in the EU', 'Verschlüsselt, in der EU gehostet', 'مشفّرة ومستضافة في الاتحاد الأوروبي', 'Cifrati, ospitati nell’UE'), t('Under the GDPR. Your data is never sold.', 'Nach der DSGVO. Ihre Daten werden nie verkauft.', 'وفق اللائحة العامة لحماية البيانات. ولا تُباع بياناتك أبدًا.', 'Secondo il GDPR. I tuoi dati non vengono mai venduti.')],
    [t('No card or guest data', 'Keine Karten- oder Gästedaten', 'لا بيانات بطاقات ولا بيانات ضيوف', 'Nessun dato di carte o degli ospiti'), t('Only sales, stock, deliveries and waste.', 'Nur Verkäufe, Bestand, Lieferungen und Abfall.', 'فقط المبيعات والمخزون والتوريدات والهدر.', 'Solo vendite, scorte, consegne e sprechi.')],
  ] as [Text, Text][],
};

export const close = {
  // (2 Dec 2026, toward a 10) the price signal the FAQ already gives: no setup fee
  line: t(
    'A 15-minute call, then a free 30-day pilot. No setup fee. No savings found, nothing to pay.',
    'Ein 15-minütiges Gespräch, dann ein kostenloser 30-Tage-Pilot. Keine Einrichtungsgebühr. Keine Einsparung, nichts zu zahlen.',
    'مكالمة مدتها 15 دقيقة، ثم تجربة مجانية لمدة 30 يومًا. بلا رسوم إعداد. لا توفير، لا دفع.',
    'Una chiamata di 15 minuti, poi un pilota gratuito di 30 giorni. Nessun costo di attivazione. Nessun risparmio, niente da pagare.',
  ),
};

/** The questions a buyer has before booking (2 Dec 2026, toward a 10): the FAQ's own answers, picked by id */
export const qa = {
  title: t('Questions before you book.', 'Fragen, bevor Sie buchen.', 'أسئلة قبل أن تحجز.', 'Domande prima di prenotare.'),
  all: t('All questions', 'Alle Fragen', 'كل الأسئلة', 'Tutte le domande'),
  ids: ['test', 'setup', 'replace'],
};
