// Stock levels (29 Nov 2026): the reference page of the solution template, its copy as the owner's brief gives it, every
// language side by side. The demo's figures, the example card and the features themselves are in
// src/content/solutions-stock.ts. The dark card over the film's corner is a figure the stock film shows: one critical
// item, "Order today" (the brief said three; the English, German and Italian films all show one).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'stock',
  callout: {
    figure: t('1', '1', '1', '1'),
    label: t('item to order today', 'Artikel heute bestellen', 'صنف يجب طلبه اليوم', 'articolo da ordinare oggi'),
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
      with: t('What runs out first, shows first.', 'Was zuerst ausgeht, steht zuerst da.', 'ما ينفد أولًا يظهر أولًا.', 'Ciò che finisce per primo, compare per primo.'),
    },
    {
      label: t('Money', 'Geld', 'المال', 'Denaro'),
      without: t('Nobody knows what the shelves are worth.', 'Niemand weiß, was die Regale wert sind.', 'لا أحد يعرف قيمة الرفوف.', 'Nessuno sa quanto vale la merce sugli scaffali.'),
      with: t('Valued every morning, your way.', 'Jeden Morgen bewertet, nach Ihrer Methode.', 'تُقيَّم كل صباح بطريقتك.', 'Valorizzate ogni mattina, a modo tuo.'),
    },
  ],
  features: [
    {
      id: 'requisitions',
      title: t('Requisitions and transfers', 'Anforderungen und Umbuchungen', 'طلبات الصرف والتحويلات', 'Richieste e trasferimenti'),
      line: t("Outlets order from the main store.", "Outlets bestellen beim Hauptlager.", "تطلب المنافذ من المخزن الرئيسي.", "I punti vendita ordinano dal magazzino centrale."),
      chip: t("Mercado slip: 10 kg potatoes, 12 issued", "Mercado-Zettel: 10 kg Kartoffeln, 12 ausgegeben", "ورقة Mercado: 10 كغ بطاطس، صُرف 12", "Foglio di Mercado: 10 kg di patate, 12 consegnati"),
    },
    {
      id: 'expected',
      title: t('Counted against expected', 'Gezählt gegen Soll', 'المعدود مقابل المتوقع', 'Contato contro atteso'),
      line: t("Expected stock against the count.", "Soll-Bestand gegen die Zählung.", "المخزون المتوقع مقابل الجرد.", "Scorte attese contro il conteggio."),
      chip: t("Lamb rack: 1.8 kg less than expected", "Lammkarree: 1,8 kg weniger als erwartet", "ضلع الضأن: أقل من المتوقع بـ 1.8 كغ", "Carré d’agnello: 1,8 kg meno dell’atteso"),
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
    {
      q: t('Do we still need to count stock?', 'Müssen wir noch Bestand zählen?', 'هل ما زلنا بحاجة إلى عدّ المخزون؟', 'Dobbiamo ancora contare le scorte?'),
      a: t("Only a few items. Spot checks keep the numbers honest.", "Nur wenige Artikel. Stichproben halten die Zahlen ehrlich.", "لأصناف قليلة فقط. الفحوص السريعة تُبقي الأرقام دقيقة.", "Solo pochi articoli. I controlli a campione mantengono i numeri affidabili."),
    },
    {
      q: t('How accurate are the numbers?', 'Wie genau sind die Zahlen?', 'ما مدى دقة الأرقام؟', 'Quanto sono precisi i numeri?'),
      a: t("Estimates, worked out nightly from sales, deliveries and waste.", "Schätzungen, jede Nacht aus Verkäufen, Lieferungen und Abfall berechnet.", "تقديرات تُحسب كل ليلة من المبيعات والتوريدات والهدر.", "Stime, calcolate ogni notte da vendite, consegne e sprechi."),
    },
    {
      q: t('Does it replace our stock system?', 'Ersetzt es unser Warenwirtschaftssystem?', 'هل يحل محل نظام المخزون لدينا؟', 'Sostituisce il nostro sistema di magazzino?'),
      a: t("No. Tyll reads the systems you already run.", "Nein. Tyll liest die Systeme, die Sie schon nutzen.", "لا. يقرأ Tyll الأنظمة التي تستخدمها بالفعل.", "No. Tyll legge i sistemi che usi già."),
    },
  ],
};
