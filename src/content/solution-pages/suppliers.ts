// Suppliers (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'suppliers',
  howSteps: [
    t("Keeps every agreed price on file", "Hält jeden vereinbarten Preis fest", "يحفظ كل سعر متفق عليه", "Conserva ogni prezzo concordato"),
    t("Checks every invoice against it", "Prüft jede Rechnung dagegen", "يطابق كل فاتورة معه", "Confronta ogni fattura con esso"),
    t("Flags any invoice above the agreed price", "Markiert jede Rechnung über dem vereinbarten Preis", "يُعلّم أي فاتورة تتجاوز السعر المتفق عليه", "Segnala ogni fattura sopra il prezzo concordato"),
  ],
  comparison: [
    { label: t("Terms", "Konditionen", "الشروط", "Condizioni"), pair: [0, 0] },
    { label: t("Invoices", "Rechnungen", "الفواتير", "Fatture"), pair: [1, 1] },
    { label: t("Backup", "Ersatz", "البديل", "Riserva"), pair: [2, 2] },
  ],
  features: [{ id: 'catalogue', chip: t("Wagyu beef mince: backup Talho Central", "Wagyu-Hackfleisch: Ersatz Talho Central", "لحم واغيو المفروم: البديل Talho Central", "Macinato di wagyu: riserva Talho Central") }, { id: 'reliability', chip: t("Peixaria Atlântico: late after holidays", "Peixaria Atlântico: nach Feiertagen spät", "Peixaria Atlântico: يتأخر بعد العطل", "Peixaria Atlântico: in ritardo dopo le feste") }],
  faq: [{ faqId: 'price' }, { faqId: 'credits' }, { faqId: 'whatsapp' }],
};
