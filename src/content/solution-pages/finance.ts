// Flagged transactions (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'finance',
  howSteps: [
    t("Reads every bill overnight", "Liest jede Rechnung über Nacht", "يقرأ كل فاتورة خلال الليل", "Legge ogni conto durante la notte"),
    t("Checks it against tickets and bookings", "Prüft sie gegen Bons und Reservierungen", "يفحصها مقابل التذاكر والحجوزات", "Lo controlla con comande e prenotazioni"),
    t("Shows only the bills worth a look", "Zeigt nur die Rechnungen, die einen Blick wert sind", "يُظهر فقط الفواتير التي تستحق النظر", "Mostra solo i conti che meritano un controllo"),
  ],
  comparison: [
    { label: t("Checks", "Prüfung", "التحقق", "Controlli"), pair: [0, 0] },
    // 30 Nov 2026: what Over pouring and Revenue, now part of this page, change
    { label: t("Drinks", "Getränke", "المشروبات", "Bevande"), from: 'pour', pair: [1, 1] },
    { label: t("Outlets", "Outlets", "المنافذ", "Punti vendita"), from: 'revenue', pair: [0, 0] },
  ],
  features: [{ id: 'room-charges', chip: t("Signed to room 1412, posted to 1421", "Auf Zimmer 1412 unterschrieben, auf 1421 gebucht", "وُقّع على الغرفة 1412 وسُجّل على 1421", "Firmato sulla camera 1412, addebitato alla 1421") }, { id: 'bills', chip: t("Coca-Cola sent to the bar, then taken off", "Coca-Cola an die Bar geschickt, dann gestrichen", "Coca-Cola أُرسلت إلى البار ثم حُذفت", "Coca-Cola mandata al bar, poi tolta") }, { id: 'covers', chip: t("Table of 4 seated 8:12 PM, no bill", "Tisch für 4, 20:12 Uhr, keine Rechnung", "طاولة لأربعة في 8:12 مساءً، بلا فاتورة", "Tavolo da 4 alle 20:12, nessun conto") }, { id: 'stock-checks', chip: t("Wagyu mince, Mercado: 1.8 kg unexplained", "Wagyu-Hack, Mercado: 1,8 kg ungeklärt", "لحم واغيو المفروم، Mercado: 1.8 كغ دون تفسير", "Macinato di wagyu, Mercado: 1,8 kg non spiegati") }],
  faq: [{ faqId: 'who' }, { faqId: 'cash' }, { faqId: 'readonly' }, { faqId: 'security' }],
};
