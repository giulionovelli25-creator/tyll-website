// Stock levels (29 Nov 2026): the reference page of the solution template, its copy as the owner's brief gives it, every
// language side by side. The demo's figures, the example card and the features themselves are in
// src/content/solutions-stock.ts. The dark card over the film's corner is a figure the stock film shows: one critical
// item, "Order today" (the brief said three; the English, German and Italian films all show one).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'stock',
  // (1 Dec 2026) the film's strongest figure, the wagyu at risk, in place of "1 item to order today"
  callout: {
    figure: t('€159', '159 €', '€159', '159 €'),
    label: t('at risk before lunch tomorrow', 'gefährdet bis morgen Mittag', 'معرّضة للخطر قبل غداء الغد', 'a rischio prima del pranzo di domani'),
  },
  howSteps: [
    t('Reads your till, deliveries and waste', 'Liest Kasse, Lieferungen und Abfall', 'يقرأ نقطة البيع والتوريدات والهدر', 'Legge cassa, consegne e sprechi'),
    t('Works out your stock overnight', 'Berechnet Ihren Bestand über Nacht', 'يحسب مخزونك خلال الليل', 'Calcola le tue scorte durante la notte'),
    t('Shows what to order by 7 AM', 'Zeigt bis 7 Uhr, was zu bestellen ist', 'يُظهر ما يجب طلبه قبل السابعة صباحًا', 'Mostra cosa ordinare entro le 7'),
  ],
  comparison: [
    {
      label: t('Time', 'Zeit', 'الوقت', 'Tempo'),
      without: t('Counted on paper, once a month.', 'Einmal im Monat auf Papier gezählt.', 'يُعدّ على الورق مرة في الشهر.', 'Contate su carta, una volta al mese.'),
      with: t('Worked out every night.', 'Jede Nacht neu berechnet.', 'يُحسب كل ليلة.', 'Calcolate ogni notte.'),
    },
    {
      label: t('Service', 'Service', 'الخدمة', 'Servizio'),
      without: t("Items run out without warning.", "Artikel gehen ohne Vorwarnung aus.", "تنفد الأصناف دون إنذار.", "Gli articoli finiscono senza preavviso."),
      with: t('Items about to run out are at the top of the list.', 'Was bald ausgeht, steht oben auf der Liste.', 'ما يوشك أن ينفد يظهر في أعلى القائمة.', 'Ciò che sta per finire è in cima alla lista.'),
    },
    // 30 Nov 2026: Stock takes is part of this page, so its gap takes the third row
    { label: t('Missing stock', 'Fehlbestand', 'المخزون المفقود', 'Merce mancante'), from: 'takes', pair: [1, 1] },
  ],
  features: [
    {
      id: 'requisitions',
      title: t('Requisitions and transfers', 'Anforderungen und Umbuchungen', 'طلبات الصرف والتحويلات', 'Richieste e trasferimenti'),
      line: t("Outlets order from the main store.", "Outlets bestellen beim Hauptlager.", "تطلب المنافذ من المخزن الرئيسي.", "I punti vendita ordinano dal magazzino centrale."),
      chip: t("Mercado slip: 10 kg potatoes, 12 issued", "Mercado-Zettel: 10 kg Kartoffeln, 12 ausgegeben", "ورقة Mercado: 10 كغ بطاطس، صُرف 12", "Foglio di Mercado: 10 kg di patate, 12 consegnati"),
    },
    {
      id: 'recipes',
      title: t('Recipe costs', 'Rezeptkosten', 'تكاليف الوصفات', 'Costi delle ricette'),
      line: t("Each dish’s cost at today’s prices.", "Die Kosten jedes Gerichts zu heutigen Preisen.", "تكلفة كل طبق بأسعار اليوم.", "Il costo di ogni piatto ai prezzi di oggi."),
      chip: t("Wagyu beef burger: 180 g mince, brioche", "Wagyu-Burger: 180 g Hackfleisch, Brioche", "برغر لحم واغيو: 180 غ لحم مفروم، بريوش", "Burger di wagyu: 180 g di macinato, brioche"),
    },
    {
      id: 'margin',
      title: t('Margin alerts', 'Margen-Hinweise', 'تنبيهات الهامش', 'Avvisi sui margini'),
      line: t("A price rise, shown on every dish.", "Eine Preiserhöhung, sichtbar in jedem Gericht.", "أثر ارتفاع السعر على كل طبق.", "Un aumento di prezzo, visto su ogni piatto."),
      chip: t("Lobster linguine: margin down about 5 points", "Hummer-Linguine: Marge rund 5 Punkte tiefer", "لينغويني الكركند: الهامش أقل بنحو 5 نقاط", "Linguine all’astice: margine giù di circa 5 punti"),
    },
  ],
  faq: [
    { faqId: 'inventory' },
    {
      q: t('Do we still need to count stock?', 'Müssen wir noch Bestand zählen?', 'هل ما زلنا بحاجة إلى عدّ المخزون؟', 'Dobbiamo ancora contare le scorte?'),
      a: t("Only a few items. Spot checks keep the numbers honest.", "Nur wenige Artikel. Stichproben halten die Zahlen ehrlich.", "لأصناف قليلة فقط. الفحوص السريعة تُبقي الأرقام دقيقة.", "Solo pochi articoli. I controlli a campione mantengono i numeri affidabili."),
    },
    {
      q: t('How accurate are the numbers?', 'Wie genau sind die Zahlen?', 'ما مدى دقة الأرقام؟', 'Quanto sono precisi i numeri?'),
      a: t("They are estimates from sales, deliveries and logged waste, updated every night. A spot check on a few items keeps them close.", "Es sind Schätzungen aus Verkäufen, Lieferungen und erfasstem Abfall, jede Nacht aktualisiert. Stichproben bei wenigen Artikeln halten sie genau.", "هي تقديرات من المبيعات والتوريدات والهدر المسجّل، تُحدَّث كل ليلة. والفحص السريع لبعض الأصناف يبقيها دقيقة.", "Sono stime da vendite, consegne e sprechi registrati, aggiornate ogni notte. Un controllo a campione su pochi articoli le mantiene precise."),
    },
    {
      q: t('Does it replace our stock system?', 'Ersetzt es unser Warenwirtschaftssystem?', 'هل يحل محل نظام المخزون لدينا؟', 'Sostituisce il nostro sistema di magazzino?'),
      a: t("No. Tyll reads the systems you already run.", "Nein. Tyll liest die Systeme, die Sie schon nutzen.", "لا. يقرأ Tyll الأنظمة التي تستخدمها بالفعل.", "No. Tyll legge i sistemi che usi già."),
    },
  ],
};
