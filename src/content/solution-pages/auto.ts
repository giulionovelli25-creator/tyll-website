// Automatic ordering (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'auto',
  howSteps: [
    t("You set the limits once", "Sie legen die Grenzen einmal fest", "تحدد الحدود مرة واحدة", "Imposti i limiti una volta"),
    t("At 06:00 Tyll builds the orders", "Um 06:00 erstellt Tyll die Bestellungen", "في 06:00 يُعدّ Tyll الطلبات", "Alle 06:00 Tyll prepara gli ordini"),
    t("Routine orders go out by themselves", "Routinebestellungen gehen von selbst raus", "تُرسل الطلبات الروتينية تلقائيًا", "Gli ordini di routine partono da soli"),
  ],
  comparison: [
    { label: t("Time", "Zeit", "الوقت", "Tempo"), pair: [0, 0] },
    { label: t("Suppliers", "Lieferanten", "المورّدون", "Fornitori"), pair: [1, 2] },
    { label: t("Control", "Kontrolle", "الرقابة", "Controllo"), pair: [2, 1] },
  ],
  features: [{ id: 'approvals', chip: t("Over €5,000: the general manager approves", "Über 5.000 €: Generaldirektor gibt frei", "أكثر من 5,000 يورو: يوافق المدير العام", "Oltre 5.000 €: approva il direttore generale") }, { id: 'channels', chip: t("Mercearia Lusa: its own ordering system", "Mercearia Lusa: eigenes Bestellsystem", "Mercearia Lusa: نظام الطلب الخاص به", "Mercearia Lusa: il suo sistema di ordini") }, { id: 'replies', chip: t("“Only 8 kg lobster, price now €98/kg”", "„Nur 8 kg Hummer, Preis jetzt 98 €/kg“", "«8 كغ فقط من الكركند، السعر الآن 98 يورو للكغ»", "«Solo 8 kg di astice, prezzo ora 98 €/kg»") }, { id: 'procurement-export', chip: t("PO-LIS-0901, cost centre 4100 F&B food", "PO-LIS-0901, Kostenstelle 4100 F&B food", "PO-LIS-0901، مركز التكلفة 4100 F&B food", "PO-LIS-0901, centro di costo 4100 F&B food") }],
  faq: [{ faqId: 'auto' }, { faqId: 'limits' }, { faqId: 'whatsapp' }],
};
