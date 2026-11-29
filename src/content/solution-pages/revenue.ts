// Revenue and reports (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'revenue',
  howSteps: [
    t("Reads revenue from your till", "Liest den Umsatz aus Ihrer Kasse", "يقرأ الإيرادات من نقطة البيع", "Legge i ricavi dalla cassa"),
    t("Adds estimated costs, by outlet and day", "Ergänzt geschätzte Kosten, nach Outlet und Tag", "يضيف التكاليف التقديرية حسب المنفذ واليوم", "Aggiunge i costi stimati, per punto vendita e giorno"),
    t("Shows what each outlet and dish earns", "Zeigt, was jedes Outlet und jedes Gericht verdient", "يُظهر ما يكسبه كل منفذ وكل طبق", "Mostra quanto rende ogni punto vendita e ogni piatto"),
  ],
  comparison: [
    { label: t("Outlets", "Outlets", "المنافذ", "Punti vendita"), pair: [0, 0] },
    { label: t("Dishes", "Gerichte", "الأطباق", "Piatti"), pair: [1, 1] },
    { label: t("Reports", "Berichte", "التقارير", "Report"), pair: [2, 2] },
  ],
  features: [{ id: 'outlets' }, { id: 'menu' }, { id: 'reports', chip: t("F&B budget this month: €95,000", "F&B-Budget diesen Monat: 95.000 €", "ميزانية الأغذية والمشروبات هذا الشهر: 95,000 يورو", "Budget F&B questo mese: 95.000 €") }],
  faq: [{ faqId: 'outlets' }, { faqId: 'export' }, { faqId: 'replace' }],
};
