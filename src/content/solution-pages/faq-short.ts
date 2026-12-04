// The questions on the solution pages, short (29 Nov 2026, the owner: "simplify the wording and decrease the amount of
// words"). The same questions as the FAQ page (by its ids), each with one short answer drawn only from that page's full
// answer, which stays on the FAQ page as it is. Nothing here says more than the full answer.
import { t, type Text } from './types';

export const faqShort: Record<string, { q: Text; a: Text }> = {
  // The "What Tyll is" questions (2 Dec 2026), one first on each solution page so the page answers its search.
  inventory: {
    q: t('Is Tyll an inventory tracker?', 'Ist Tyll eine Lagerverwaltung?', 'هل Tyll أداة لتتبّع المخزون؟', 'Tyll tiene traccia del magazzino?'),
    a: t('Yes. Stock is worked out every night from sales, deliveries and waste.', 'Ja. Der Bestand wird jede Nacht aus Verkäufen, Lieferungen und Abfall berechnet.', 'نعم. يُحسب المخزون كل ليلة من المبيعات والتوريدات والهدر.', 'Sì. Le scorte si calcolano ogni notte da vendite, consegne e sprechi.'),
  },
  purchasing: {
    q: t('Is Tyll purchasing software?', 'Ist Tyll eine Einkaufssoftware?', 'هل Tyll برنامج مشتريات؟', 'Tyll è un software per gli acquisti?'),
    a: t('Yes. It works out the order, can send it at 06:00 and checks each delivery.', 'Ja. Tyll berechnet die Bestellung, kann sie um 06:00 senden und prüft jede Lieferung.', 'نعم. يحسب الطلب، ويمكنه إرساله الساعة 06:00، ويطابق كل توريد.', 'Sì. Calcola l’ordine, può inviarlo alle 06:00 e controlla ogni consegna.'),
  },
  expiry: {
    q: t('Does Tyll manage expiry dates?', 'Verwaltet Tyll Verbrauchsdaten?', 'هل يدير Tyll تواريخ الصلاحية؟', 'Tyll gestisce le scadenze?'),
    a: t('Yes. Every batch with its use-by date, and what to use first.', 'Ja. Jede Charge mit ihrem Verbrauchsdatum, und was zuerst weg muss.', 'نعم. كل دفعة مع تاريخ صلاحيتها، وما يجب استخدامه أولًا.', 'Sì. Ogni lotto con la sua scadenza, e cosa usare prima.'),
  },
  who: {
    q: t('Who is Tyll for?', 'Für wen ist Tyll?', 'لمن صُمّم Tyll؟', 'Per chi è Tyll?'),
    a: t('Hotels, restaurants and groups, from one outlet to many.', 'Hotels, Restaurants und Gruppen, vom einzelnen Outlet bis zu vielen.', 'الفنادق والمطاعم والمجموعات، من منفذ واحد إلى عدة منافذ.', 'Hotel, ristoranti e gruppi, da un punto vendita a molti.'),
  },
  scan: {
    q: t('Can Tyll read paper slips and delivery notes?', 'Kann Tyll Papierzettel und Lieferscheine lesen?', 'هل يقرأ Tyll الأوراق وإشعارات التسليم؟', 'Tyll sa leggere fogli e bolle di consegna?'),
    a: t('Yes, from a photo. A person checks every field before it is saved.', 'Ja, per Foto. Eine Person prüft jedes Feld vor dem Speichern.', 'نعم، من صورة. يراجع شخص كل حقل قبل الحفظ.', 'Sì, da una foto. Una persona controlla ogni campo prima del salvataggio.'),
  },
  staff: {
    q: t('How much work is it for staff?', 'Wie viel Arbeit ist das für das Team?', 'كم يتطلب ذلك من الموظفين؟', 'Quanto lavoro è per il personale?'),
    a: t('Two taps to log waste: the item, then the amount. Tyll does the rest.', 'Zwei Fingertipps pro Abfall: der Artikel, dann die Menge. Den Rest macht Tyll.', 'نقرتان لتسجيل الهدر: الصنف ثم الكمية. ويتولى Tyll الباقي.', 'Due tocchi per uno spreco: l’articolo, poi la quantità. Al resto pensa Tyll.'),
  },
  replace: {
    q: t('Do we have to replace our POS?', 'Müssen wir unsere Kasse ersetzen?', 'هل علينا استبدال نظام نقاط البيع؟', 'Dobbiamo sostituire il nostro POS?'),
    a: t('No. Tyll works next to the systems you already use.', 'Nein. Tyll arbeitet neben den Systemen, die Sie schon nutzen.', 'لا. يعمل Tyll إلى جانب الأنظمة التي تستخدمها بالفعل.', 'No. Tyll lavora accanto ai sistemi che usi già.'),
  },
  outlets: {
    q: t('Does it work across outlets and hotels?', 'Funktioniert es über mehrere Outlets und Hotels?', 'هل يعمل مع عدة منافذ وفنادق؟', 'Funziona con più punti vendita e hotel?'),
    a: t('Yes. Every outlet in one place, each hotel in its own currency.', 'Ja. Alle Outlets an einem Ort, jedes Hotel in seiner Währung.', 'نعم. كل المنافذ في مكان واحد، وكل فندق بعملته.', 'Sì. Tutti i punti vendita in un posto, ogni hotel nella sua valuta.'),
  },
  ai: {
    q: t('Does an AI decide what we order?', 'Entscheidet eine KI, was wir bestellen?', 'هل يقرر الذكاء الاصطناعي ما نطلبه؟', 'È un’IA a decidere cosa ordiniamo?'),
    a: t('No. Each quantity comes from your usage, bookings and stock on hand, and Tyll shows the working.', 'Nein. Jede Menge ergibt sich aus Verbrauch, Reservierungen und Bestand, und Tyll zeigt die Rechnung.', 'لا. كل كمية تأتي من استهلاكك وحجوزاتك ومخزونك الحالي، ويُظهر Tyll طريقة الحساب.', 'No. Ogni quantità nasce da consumi, prenotazioni e scorte, e Tyll mostra il calcolo.'),
  },
  auto: {
    q: t('Can Tyll order automatically?', 'Kann Tyll automatisch bestellen?', 'هل يستطيع Tyll الطلب تلقائيًا؟', 'Tyll può ordinare in automatico?'),
    a: t('Yes, if you switch it on: at 06:00, within the limits you set.', 'Ja, wenn Sie es einschalten: um 06:00, innerhalb Ihrer Grenzen.', 'نعم، إن فعّلته: الساعة 06:00، ضمن الحدود التي تضعها.', 'Sì, se lo attivi: alle 06:00, entro i limiti che imposti.'),
  },
  limits: {
    q: t('Can we set our own approval limits?', 'Können wir eigene Freigabelimits festlegen?', 'هل يمكننا وضع حدود الموافقة الخاصة بنا؟', 'Possiamo impostare i nostri limiti di approvazione?'),
    a: t('Yes, per hotel. Nobody approves an order they raised.', 'Ja, pro Hotel. Niemand gibt eine eigene Bestellung frei.', 'نعم، لكل فندق. لا أحد يوافق على طلب أنشأه بنفسه.', 'Sì, per hotel. Nessuno approva un ordine che ha creato.'),
  },
  whatsapp: {
    q: t('Can suppliers reply on WhatsApp?', 'Können Lieferanten per WhatsApp antworten?', 'هل يستطيع المورّدون الرد عبر واتساب؟', 'I fornitori possono rispondere su WhatsApp?'),
    a: t('Yes. A reply becomes proposed changes, for purchasing to accept or not.', 'Ja. Eine Antwort wird zu Änderungsvorschlägen, die der Einkauf annimmt oder nicht.', 'نعم. يتحول الرد إلى تغييرات مقترحة يقبلها قسم المشتريات أو يرفضها.', 'Sì. La risposta diventa modifiche proposte, che gli acquisti accettano o no.'),
  },
  credits: {
    q: t('Does Tyll send credit requests?', 'Schickt Tyll Gutschriftsanfragen?', 'هل يرسل Tyll طلبات الإشعار الدائن؟', 'Tyll invia le richieste di nota di credito?'),
    a: t('Yes, by email or WhatsApp with photos, and it sends reminders.', 'Ja, per E-Mail oder WhatsApp mit Fotos, und es erinnert nach.', 'نعم، بالبريد أو واتساب مع الصور، ويرسل التذكيرات.', 'Sì, via email o WhatsApp con le foto, e manda i solleciti.'),
  },
  price: {
    q: t('What if a supplier raises a price?', 'Was, wenn ein Lieferant den Preis erhöht?', 'ماذا لو رفع مورّد سعرًا؟', 'E se un fornitore aumenta un prezzo?'),
    a: t('Tyll works it through every recipe and alerts you if a margin falls.', 'Tyll rechnet ihn in jedes Rezept ein und meldet, wenn eine Marge sinkt.', 'يحسب Tyll أثره على كل وصفة وينبّهك حين ينخفض هامش.', 'Tyll lo applica a ogni ricetta e ti avvisa se un margine scende.'),
  },
  export: {
    q: t('Can we export to accounting?', 'Können wir in die Buchhaltung exportieren?', 'هل يمكننا التصدير إلى المحاسبة؟', 'Possiamo esportare verso la contabilità?'),
    a: t('Yes: orders, goods receipts and invoices, as CSV or JSON.', 'Ja: Bestellungen, Wareneingänge und Rechnungen, als CSV oder JSON.', 'نعم: الطلبات وإيصالات الاستلام والفواتير، بصيغة CSV أو JSON.', 'Sì: ordini, entrate merci e fatture, in CSV o JSON.'),
  },
  cash: {
    q: t('Does Tyll check cash?', 'Prüft Tyll das Bargeld?', 'هل يتحقق Tyll من النقد؟', 'Tyll controlla i contanti?'),
    a: t('Yes: the cash counted each shift against cash sales on the till.', 'Ja: das gezählte Bargeld jeder Schicht gegen die Barverkäufe der Kasse.', 'نعم: النقد المعدود في كل وردية مقابل المبيعات النقدية في الصندوق.', 'Sì: i contanti contati a ogni turno contro le vendite in contanti in cassa.'),
  },
  readonly: {
    q: t('Can Tyll change our systems?', 'Kann Tyll unsere Systeme ändern?', 'هل يمكن لـ Tyll تغيير أنظمتنا؟', 'Tyll può modificare i nostri sistemi?'),
    a: t('No. Tyll is read only and never changes anything.', 'Nein. Tyll liest nur und ändert nie etwas.', 'لا. Tyll يقرأ فقط ولا يغيّر أي شيء.', 'No. Tyll legge soltanto e non modifica mai nulla.'),
  },
  security: {
    q: t('How is our data protected?', 'Wie sind unsere Daten geschützt?', 'كيف تُحمى بياناتنا؟', 'Come sono protetti i nostri dati?'),
    a: t('Encrypted, hosted in the EU and never sold. No card numbers or guest data.', 'Verschlüsselt, in der EU gehostet, nie verkauft. Keine Kartennummern oder Gästedaten.', 'مشفّرة ومستضافة في الاتحاد الأوروبي ولا تُباع أبدًا. لا أرقام بطاقات ولا بيانات ضيوف.', 'Cifrati, ospitati nell’UE e mai venduti. Niente numeri di carta né dati degli ospiti.'),
  },
};
