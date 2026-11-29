// Waste and breakage (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'waste',
  howSteps: [
    t("Staff tap the item and the amount", "Das Team tippt Artikel und Menge an", "يختار الفريق الصنف والكمية بنقرتين", "Il team tocca l’articolo e la quantità"),
    t("Each entry gets its cost", "Jeder Eintrag bekommt seine Kosten", "كل إدخال يحصل على تكلفته", "Ogni voce riceve il suo costo"),
    t("Reasons show where it comes from", "Gründe zeigen, woher er kommt", "الأسباب تُظهر مصدره", "I motivi mostrano da dove viene"),
  ],
  comparison: [
    { label: t("Logging", "Erfassen", "التسجيل", "Registrazione"), pair: [0, 0] },
    { label: t("Cost", "Kosten", "التكلفة", "Costo"), pair: [1, 1] },
    { label: t("Reasons", "Gründe", "الأسباب", "Motivi"), pair: [2, 2] },
  ],
  features: [{ id: 'prepared', chip: t("Note: “Fridge 2 lost temperature”", "Notiz: „Kühlschrank 2 hat Temperatur verloren“", "ملاحظة: «ارتفعت حرارة الثلاجة 2»", "Nota: «Il frigo 2 ha perso temperatura»") }, { id: 'empties', chip: t("Bar Azulejo crate, Friday late shift", "Kiste Bar Azulejo, Freitag Spätschicht", "صندوق Bar Azulejo، وردية الجمعة المسائية", "Cassa del Bar Azulejo, venerdì turno serale") }, { id: 'trend', chip: t("Top reason: Unused or dropped", "Häufigster Grund: Nicht verwendet oder fallen gelassen", "السبب الأول: غير مستخدم أو سقط", "Motivo principale: non usato o caduto") }],
  faq: [{ faqId: 'staff' }, { faqId: 'scan' }, { faqId: 'outlets' }],
};
