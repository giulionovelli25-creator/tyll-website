// Expiring soon (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'expiry',
  howSteps: [
    t("Reads each batch and its use-by date", "Liest jede Charge mit ihrem Verbrauchsdatum", "يقرأ كل دفعة وتاريخ صلاحيتها", "Legge ogni lotto con la sua data di scadenza"),
    t("Spots what won’t be used in time", "Erkennt, was nicht rechtzeitig verbraucht wird", "يرصد ما لن يُستهلك في الوقت", "Vede cosa non si userà in tempo"),
    t("Shows what to use first, and how", "Zeigt, was zuerst weg muss, und wie", "يُظهر ما يجب استخدامه أولًا، وكيف", "Mostra cosa usare prima, e come"),
  ],
  comparison: [
    { label: t("Dates", "Daten", "التواريخ", "Date"), pair: [0, 0] },
    { label: t("Waste", "Abfall", "الهدر", "Sprechi"), pair: [1, 1] },
    // 30 Nov 2026: Waste and breakage is part of this page
    { label: t("Logging", "Erfassung", "التسجيل", "Registrazione"), from: 'waste', pair: [0, 0] },
  ],
  features: [{ id: 'batches', chip: t("Sea bass fillet, 14 kg: use by tomorrow", "Wolfsbarschfilet, 14 kg: bis morgen verbrauchen", "فيليه القاروص، 14 كغ: يُستخدم قبل الغد", "Filetto di branzino, 14 kg: da usare entro domani") }, { id: 'use-by', chip: t("Salmon fillet label: use by in 2 days", "Etikett Lachsfilet: in 2 Tagen verbrauchen", "ملصق فيليه السلمون: يُستخدم خلال يومين", "Etichetta del filetto di salmone: entro 2 giorni") }],
  faq: [{ faqId: 'expiry' }, { faqId: 'scan' }, { faqId: 'staff' }, { faqId: 'replace' }],
};
