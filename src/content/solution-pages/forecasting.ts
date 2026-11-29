// Predictions (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'forecasting',
  howSteps: [
    t("Reads bookings, events and what you use", "Liest Buchungen, Events und Ihren Verbrauch", "يقرأ الحجوزات والفعاليات وما تستهلكه", "Legge prenotazioni, eventi e consumi"),
    t("Predicts what you will need", "Sagt voraus, was Sie brauchen werden", "يتوقع ما ستحتاجه", "Prevede di cosa avrai bisogno"),
    t("Builds one order, with order-by dates", "Erstellt eine Bestellung, mit Bestellfristen", "يُعدّ طلبًا واحدًا مع مواعيد الطلب", "Prepara un ordine unico, con le date entro cui ordinare"),
  ],
  comparison: [
    { label: t("Ordering", "Bestellen", "الطلب", "Ordini"), pair: [0, 0] },
    { label: t("Stock", "Bestand", "المخزون", "Scorte"), pair: [1, 1] },
    { label: t("Suppliers", "Lieferanten", "المورّدون", "Fornitori"), pair: [2, 2] },
  ],
  features: [{ id: 'to-order', line: t("A minimum and maximum per item.", "Ein Minimum und Maximum pro Artikel.", "حد أدنى وأقصى لكل صنف.", "Un minimo e un massimo per articolo.") }, { id: 'top-ups', chip: t("In-Room Dining: 12 L milk, 60 eggs", "In-Room Dining: 12 l Milch, 60 Eier", "In-Room Dining: 12 لترًا من الحليب، 60 بيضة", "In-Room Dining: 12 l di latte, 60 uova") }, { id: 'prep', chip: t("Conference dinner: 72 lamb chops", "Konferenzdinner: 72 Lammkoteletts", "عشاء المؤتمر: 72 قطعة ضلع ضأن", "Cena della conferenza: 72 costolette d’agnello") }, { id: 'next-7-days', chip: t("In 2 days: conference dinner, 180 guests", "In 2 Tagen: Konferenzdinner, 180 Gäste", "بعد يومين: عشاء مؤتمر، 180 ضيفًا", "Tra 2 giorni: cena della conferenza, 180 ospiti") }],
  faq: [{ faqId: 'ai' }, { faqId: 'auto' }, { faqId: 'outlets' }],
};
