// Stock takes and missing stock (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'takes',
  howSteps: [
    t("Count the storeroom in Tyll", "Lager in Tyll zählen", "اعدد المخزن في Tyll", "Conta il magazzino in Tyll"),
    t("Tyll values every gap", "Tyll bewertet jede Lücke", "يُقيّم Tyll كل فرق", "Tyll valorizza ogni scarto"),
    t("Approved counts go to month end", "Freigegebene Zählungen gehen in den Monatsabschluss", "الجرد المعتمد يذهب إلى نهاية الشهر", "Gli inventari approvati vanno a fine mese"),
  ],
  comparison: [
    { label: t("Counting", "Zählen", "العدّ", "Conteggio"), pair: [0, 0] },
    { label: t("Gaps", "Abweichungen", "الفروق", "Scarti"), pair: [1, 1] },
    { label: t("Month end", "Monatsende", "نهاية الشهر", "Fine mese"), pair: [2, 2] },
  ],
  features: [{ id: 'missing-stock', chip: t("Wagyu beef mince: 16.2 kg used, 14.4 expected", "Wagyu-Hackfleisch: 16,2 kg verbraucht, 14,4 erwartet", "لحم واغيو المفروم: استُهلك 16.2 كغ، والمتوقع 14.4", "Macinato di wagyu: 16,2 kg usati, 14,4 attesi") }, { id: 'bought', chip: t("Coca-Cola: 72 extra cans each delivery", "Coca-Cola: 72 Dosen zu viel je Lieferung", "Coca-Cola: 72 علبة إضافية في كل توريد", "Coca-Cola: 72 lattine in più a ogni consegna") }, { id: 'month-end' }, { id: 'blind' }],
  faq: [{ faqId: 'scan' }, { faqId: 'export' }, { faqId: 'outlets' }],
};
