// Predictions (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'forecasting',
  // 30 Nov 2026: the page holds ordering and the checks on arrival too
  howSteps: [
    t("Predicts what you will need", "Sagt voraus, was Sie brauchen", "يتوقع ما ستحتاجه", "Prevede di cosa avrai bisogno"),
    t("Sends routine orders at 06:00", "Schickt Routinebestellungen um 06:00", "يرسل الطلبات الروتينية الساعة 06:00", "Invia gli ordini abituali alle 06:00"),
    t("Checks every delivery and invoice", "Prüft jede Lieferung und Rechnung", "يفحص كل توريد وكل فاتورة", "Controlla ogni consegna e fattura"),
  ],
  comparison: [
    { label: t("Ordering", "Bestellen", "الطلب", "Ordini"), pair: [0, 0] },
    // 30 Nov 2026: what Automatic ordering and Suppliers, now part of this page, change
    { label: t("Sending", "Versand", "الإرسال", "Invio"), from: 'auto', pair: [0, 0] },
    { label: t("Invoices", "Rechnungen", "الفواتير", "Fatture"), from: 'suppliers', pair: [1, 1] },
  ],
  features: [{ id: 'top-ups', chip: t("In-Room Dining: 12 L milk, 60 eggs", "In-Room Dining: 12 l Milch, 60 Eier", "In-Room Dining: 12 لترًا من الحليب، 60 بيضة", "In-Room Dining: 12 l di latte, 60 uova") }, { id: 'prep', chip: t("Conference dinner: 72 lamb chops", "Konferenzdinner: 72 Lammkoteletts", "عشاء المؤتمر: 72 قطعة ضلع ضأن", "Cena della conferenza: 72 costolette d’agnello") }, { id: 'next-7-days', chip: t("In 2 days: conference dinner, 180 guests", "In 2 Tagen: Konferenzdinner, 180 Gäste", "بعد يومين: عشاء مؤتمر، 180 ضيفًا", "Tra 2 giorni: cena della conferenza, 180 ospiti") }, { id: 'to-order', line: t("A minimum and maximum per item.", "Ein Minimum und Maximum pro Artikel.", "حد أدنى وأقصى لكل صنف.", "Un minimo e un massimo per articolo.") }],
  faq: [{ faqId: 'purchasing' }, { faqId: 'ai' }, { faqId: 'auto' }, { faqId: 'credits' }],
};
