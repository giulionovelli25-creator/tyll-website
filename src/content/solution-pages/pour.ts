// Over pouring (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'pour',
  howSteps: [
    t("Photograph the empty bottles", "Leere Flaschen fotografieren", "صوّر الزجاجات الفارغة", "Fotografa le bottiglie vuote"),
    t("Tyll matches them to the till", "Tyll gleicht sie mit der Kasse ab", "يطابقها Tyll مع الصندوق", "Tyll le confronta con la cassa"),
    t("The gap shows by outlet and shift", "Die Abweichung zeigt sich nach Outlet und Schicht", "يظهر الفرق حسب المنفذ والوردية", "Lo scarto si vede per punto vendita e turno"),
  ],
  comparison: [
    { label: t("Bottles", "Flaschen", "الزجاجات", "Bottiglie"), pair: [0, 0] },
    { label: t("Gaps", "Abweichungen", "الفروق", "Scarti"), pair: [1, 1] },
    { label: t("Shifts", "Schichten", "الورديات", "Turni"), pair: [2, 2] },
  ],
  features: [{ id: 'patterns', chip: t("Bar Azulejo, Friday late: 7 bottles unbilled", "Bar Azulejo, Freitag spät: 7 Flaschen nicht berechnet", "Bar Azulejo، الجمعة مساءً: 7 زجاجات غير محسوبة", "Bar Azulejo, venerdì sera: 7 bottiglie non battute") }, { id: 'missing-drinks', chip: t("Coca-Cola, Mercado: 38 used, 30 sold", "Coca-Cola, Mercado: 38 verbraucht, 30 verkauft", "Coca-Cola، Mercado: استُهلكت 38 وبيعت 30", "Coca-Cola, Mercado: 38 usate, 30 vendute") }],
  faq: [{ faqId: 'scan' }, { faqId: 'staff' }, { faqId: 'outlets' }],
};
