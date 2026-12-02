// 2 Dec 2026: English and German titles and descriptions of the four pages lead with what people search for
// (inventory tracking, purchasing and ordering software, expiry date management, POS reconciliation; German
// Lagerverwaltung, Einkauf und Bestellsoftware, MHD-Kontrolle, Kassenabgleich) for restaurants and hotels.
// Search titles and descriptions for the solution pages, in all four languages (round 5, 25 Nov 2026): every title
// unique, every description 140 to 160 characters and saying what the page does, not its headline. Since 30 Nov 2026
// four pages are built (stock, forecasting, expiry and finance, as Stock, Purchasing, Waste and Reconciliation, each
// holding the pages folded into it, with their own words here); the other entries are kept for reference.
import type { Locale, FeatureKey } from '../i18n';

type Meta = { title: string; description: string };

export const solutionSeo: Partial<Record<FeatureKey, Partial<Record<Locale, Meta>>>> = {
  stock: {
    en: { title: "Inventory Tracking Software for Restaurants & Hotels | Tyll", description: "Track inventory without counting it all: stock worked out every night from POS sales, deliveries and waste, with stock takes that explain every gap." },
    de: { title: "Lagerverwaltung & Inventur für Gastronomie und Hotels | Tyll", description: "Lagerbestand ohne Komplettzählung: jede Nacht aus Kassenverkäufen, Lieferungen und Abfall berechnet, mit Inventuren, die jede Lücke erklären." },
    it: { title: "Scorte e inventari in hotel | Tyll", description: "Scorte calcolate ogni notte da vendite, consegne e sprechi, con inventari che spiegano ogni differenza. Vedi cosa finisce per primo e dove è finita la merce." },
    ar: { title: "مستويات المخزون والجرد في الفنادق | Tyll", description: "مخزون يُحسب كل ليلة من المبيعات والتوريدات والهدر المسجّل، مع جرد يفسّر كل فرق. اعرف ما ينفد أولًا وأين ذهب المخزون، قبل أن يلاحظه أحد في المطبخ." },
  },
  expiry: {
    en: { title: "Expiry Date Management & Food Waste Tracking | Tyll", description: "Every batch with its use-by date and what to use first. Staff log waste and breakage in two taps, so you see what expiry and waste cost, by outlet and why." },
    de: { title: "MHD-Kontrolle und Lebensmittelabfall erfassen | Tyll", description: "Jede Charge mit Verbrauchsdatum und was zuerst weg muss. Abfall und Bruch in zwei Fingertipps erfasst, mit den Kosten pro Outlet und dem Grund." },
    it: { title: "Sprechi alimentari e scadenze negli hotel | Tyll", description: "Tyll segue ogni lotto con la sua scadenza e segnala cosa usare prima. Sprechi e rotture si registrano in due tocchi, con il costo per punto vendita e il motivo." },
    ar: { title: "هدر الطعام وتتبّع الصلاحية في الفنادق | Tyll", description: "يتتبّع Tyll كل دفعة مع تاريخ صلاحيتها وينبّهك إلى ما يجب استخدامه أولًا. يسجّل الموظفون الهدر والكسر بنقرتين، فتعرف تكلفته حسب المنفذ وسببه." },
  },
  waste: {
    en: { title: 'Food Waste and Breakage Tracking for Hotels | Tyll', description: 'Log waste and breakage in two taps: the item, the amount and the reason. See what it cost by outlet and by month, and what is thrown away most often.' },
    de: { title: 'Lebensmittelabfall und Bruch im Hotel erfassen | Tyll', description: 'Abfall und Bruch in zwei Fingertipps erfassen: Artikel, Menge und Grund. Sehen Sie die Kosten pro Outlet und Monat und was am häufigsten weggeworfen wird.' },
    it: { title: 'Sprechi alimentari e rotture negli hotel | Tyll', description: 'Registra sprechi e rotture in due tocchi: prodotto, quantità e motivo. Vedi quanto sono costati per punto vendita e per mese, e cosa si butta più spesso.' },
    ar: { title: 'تسجيل هدر الطعام والكسر في الفنادق | Tyll', description: 'سجّل الهدر والكسر بنقرتين: الصنف والكمية والسبب. اعرف تكلفته حسب المنفذ والشهر، وما الذي يُرمى أكثر من غيره، دون جداول بيانات أو أوراق أو آلات حاسبة.' },
  },
  forecasting: {
    en: { title: "Purchasing & Ordering Software for Restaurants & Hotels | Tyll", description: "Tyll works out what to order, sends routine orders at 06:00 within your limits, checks every delivery and invoice, and shows how reliable each supplier is." },
    de: { title: "Einkauf & Bestellsoftware für Gastronomie und Hotels | Tyll", description: "Tyll berechnet, was zu bestellen ist, schickt Routinebestellungen um 06:00, prüft Lieferungen und Rechnungen und zeigt, wie zuverlässig jeder Lieferant ist." },
    it: { title: "Acquisti in hotel: previsioni, ordini e fatture | Tyll", description: "Tyll calcola cosa ordinare, invia gli ordini abituali alle 06:00 entro i tuoi limiti e controlla ogni consegna e fattura con l’ordine e il prezzo concordato." },
    ar: { title: "مشتريات الفندق: التوقعات والطلبات والفواتير | Tyll", description: "يحسب Tyll ما يجب طلبه، ويرسل الطلبات الروتينية الساعة 06:00 ضمن حدودك، ويطابق كل توريد وكل فاتورة مع الطلب ومع السعر المتفق عليه مع المورّد." },
  },
  auto: {
    en: { title: 'Automatic Purchase Orders for Hotels and Restaurants | Tyll', description: 'Routine orders go out at 06:00 by email or WhatsApp, within the limits you set. Larger orders wait for approval, and supplier replies come back into Tyll.' },
    de: { title: 'Automatische Bestellungen für Hotels | Tyll', description: 'Routinebestellungen gehen um 06:00 per E-Mail oder WhatsApp raus, im Rahmen Ihrer Limits. Größere warten auf Freigabe, Antworten der Lieferanten kommen zurück.' },
    it: { title: 'Ordini d’acquisto automatici per hotel | Tyll', description: 'Gli ordini abituali partono alle 06:00 via email o WhatsApp, entro i limiti che imposti. Quelli più grandi attendono approvazione e le risposte tornano in Tyll.' },
    ar: { title: 'أوامر شراء تلقائية للفنادق والمطاعم | Tyll', description: 'تُرسل الطلبات الروتينية في السادسة صباحًا عبر البريد أو واتساب ضمن الحدود التي تضعها. وتنتظر الطلبات الأكبر الموافقة، وتعود ردود الموردين إلى Tyll.' },
  },
  deliveries: {
    en: { title: 'Supplier Delivery and Invoice Checks for Hotels | Tyll', description: 'Every delivery note is checked against the order and the invoice. Short weights become credit requests, and only invoices that do not match wait for you.' },
    de: { title: 'Lieferungen und Lieferantenrechnungen prüfen | Tyll', description: 'Jeder Lieferschein wird mit Bestellung und Rechnung abgeglichen. Fehlmengen werden zu Gutschriftanfragen, und nur abweichende Rechnungen warten auf Sie.' },
    it: { title: 'Controllo di consegne e fatture dei fornitori | Tyll', description: 'Ogni bolla viene confrontata con l’ordine e la fattura. I cali di peso diventano richieste di nota di credito e solo le fatture che non tornano aspettano te.' },
    ar: { title: 'مطابقة توريدات الموردين وفواتيرهم | Tyll', description: 'يُطابَق كل إشعار توريد مع الطلب والفاتورة. يتحوّل النقص في الوزن إلى طلب إشعار دائن، ولا تنتظرك إلا الفواتير التي لا تتطابق مع ما تم توريده فعلًا.' },
  },
  takes: {
    en: { title: 'Hotel Stock Takes and Missing Stock | Tyll', description: 'Count the storeroom by barcode or by typing, and see every gap explained: what was sold, delivered, wasted or simply missing since the last stock take.' },
    de: { title: 'Inventur im Hotel und fehlender Bestand | Tyll', description: 'Zählen Sie das Lager per Barcode oder Eingabe und sehen Sie jede Lücke erklärt: was seit der letzten Inventur verkauft, geliefert, weggeworfen wurde oder fehlt.' },
    it: { title: 'Inventari in hotel e merce mancante | Tyll', description: 'Conta il magazzino col codice a barre o a mano e vedi ogni differenza spiegata: cosa è stato venduto, consegnato, buttato o è sparito dall’ultimo conteggio.' },
    ar: { title: 'جرد المخزون في الفنادق والمخزون المفقود | Tyll', description: 'اجرد المخزن بالباركود أو بالإدخال اليدوي، وشاهد تفسير كل فرق: ما بيع أو ورد أو أُهدر أو فُقد ببساطة منذ آخر جرد، في مكان واحد ولكل منفذ على حدة.' },
  },
  pour: {
    en: { title: 'Bar Inventory Variance: Pours vs Glasses Sold | Tyll', description: 'See how many glasses each bottle really gave, by outlet and shift, and what the gap is worth. Empty bottles are counted by label against the till each night.' },
    de: { title: 'Schankverlust messen: Überschenken erkennen | Tyll', description: 'Wie viele Gläser jede Flasche wirklich ergab, nach Outlet und Schicht, mit dem Wert der Differenz. Leere Flaschen werden jede Nacht mit der Kasse abgeglichen.' },
    it: { title: 'Versamento eccessivo al bar: bicchieri e bottiglie | Tyll', description: 'Vedi quanti bicchieri ha dato davvero ogni bottiglia, per punto vendita e turno, e quanto vale la differenza. Le vuote si contano ogni notte contro la cassa.' },
    ar: { title: 'الإفراط في السكب: الكؤوس مقابل المبيعات | Tyll', description: 'اعرف كم كأسًا أعطت كل زجاجة فعلًا، حسب المنفذ والوردية، وكم تساوي الفجوة. وتُعدّ الزجاجات الفارغة كل ليلة حسب الملصق وتُقارن بما سُجّل في نقاط البيع.' },
  },
  finance: {
    en: { title: "POS Reconciliation and Bar Variance Checks | Tyll", description: "Every night Tyll checks bills against kitchen and bar tickets, finds drinks poured but never billed and shows revenue by outlet. You only see what needs a look." },
    de: { title: "Kassenabgleich und Schankverlust prüfen | Tyll", description: "Jede Nacht prüft Tyll Rechnungen gegen Küchen- und Barbons, findet nie berechnete Getränke und zeigt den Umsatz je Outlet. Sie sehen nur, was zu prüfen ist." },
    it: { title: "Controllo conti, versamenti e ricavi | Tyll", description: "Ogni notte Tyll confronta conti, addebiti in camera e coperti con comande e prenotazioni, trova le bevande mai battute e mostra i ricavi per punto vendita." },
    ar: { title: "فحص الفواتير والإفراط في السكب والإيرادات | Tyll", description: "يطابق Tyll كل ليلة الفواتير ورسوم الغرف وعدد الضيوف مع تذاكر المطبخ والحجوزات، ويجد المشروبات المسكوبة دون فاتورة، ويُظهر الإيرادات حسب المنفذ." },
  },
  revenue: {
    en: { title: 'Hotel Revenue and Reports by Outlet | Tyll', description: 'Revenue for today, the last 7 and the last 30 days, by outlet and by menu item, with estimated operating contribution, and reports to download as PDF or CSV.' },
    de: { title: 'Umsatz und Berichte je Outlet im Hotel | Tyll', description: 'Umsatz von heute, den letzten 7 und 30 Tagen, je Outlet und Gericht, mit geschätztem Betriebsbeitrag, und Berichte zum Herunterladen als PDF oder CSV.' },
    it: { title: 'Ricavi e report per punto vendita in hotel | Tyll', description: 'I ricavi di oggi, degli ultimi 7 e 30 giorni, per punto vendita e per piatto, con il contributo operativo stimato e report da scaricare in PDF o CSV.' },
    ar: { title: 'إيرادات الفندق وتقاريره حسب المنفذ | Tyll', description: 'إيرادات اليوم وآخر 7 و30 يومًا، حسب المنفذ وحسب كل صنف في القائمة، مع المساهمة التشغيلية التقديرية، وتقارير جاهزة للتنزيل بصيغة PDF أو CSV في أي وقت.' },
  },
  suppliers: {
    en: { title: 'Hotel Supplier Catalogue and Reliability | Tyll', description: 'One catalogue of your suppliers, their prices and terms, with how reliably each one delivers: late deliveries, short weights and credits, supplier by supplier.' },
    de: { title: 'Lieferantenkatalog und Lieferzuverlässigkeit | Tyll', description: 'Ein Katalog Ihrer Lieferanten mit Preisen und Konditionen, und wie zuverlässig jeder liefert: verspätete Lieferungen, Fehlmengen und Gutschriften je Lieferant.' },
    it: { title: 'Catalogo fornitori e affidabilità delle consegne | Tyll', description: 'Un catalogo dei tuoi fornitori, con prezzi e condizioni, e quanto è affidabile ognuno: ritardi, cali di peso e note di credito, fornitore per fornitore.' },
    ar: { title: 'دليل الموردين وموثوقية التوريد | Tyll', description: 'دليل واحد لمورديك وأسعارهم وشروطهم، مع مدى موثوقية كل مورد في التوريد: التأخير ونقص الوزن والإشعارات الدائنة، موردًا بعد مورد وعلى مدى الأشهر.' },
  },
};
