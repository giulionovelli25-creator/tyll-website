// Deliveries and invoices (29 Nov 2026): this page's own copy for the solution template, every language side by side. The demo's
// figures, the without and with lines and the features themselves are in src/content/solutions-*.ts. Built from the
// page's existing copy only: the how it works steps retell its intro and the film's steps, the comparison rows label
// its existing lines, the features are its own, and the questions are answers from the FAQ page (by id).
import { t, type PageSource } from './types';

export const page: PageSource = {
  key: 'deliveries',
  howSteps: [
    t("Photograph the delivery note", "Lieferschein fotografieren", "صوّر إشعار التسليم", "Fotografa la bolla di consegna"),
    t("Tyll sets it against the order", "Tyll gleicht ihn mit der Bestellung ab", "يطابقه Tyll مع الطلب", "Tyll la confronta con l’ordine"),
    t("Differences become credit requests, chased", "Abweichungen werden zu Gutschriftsanfragen, nachverfolgt", "تصبح الفروق طلبات استرداد تُتابَع", "Le differenze diventano richieste di nota di credito, sollecitate"),
  ],
  comparison: [
    { label: t("Checks", "Prüfung", "التحقق", "Controlli"), pair: [0, 0] },
    { label: t("Payments", "Zahlungen", "المدفوعات", "Pagamenti"), pair: [1, 1] },
    { label: t("Credits", "Gutschriften", "الاستردادات", "Note di credito"), pair: [2, 2] },
  ],
  features: [{ id: 'short-weight', chip: t("Lobster tail: 3.80 kg on the scale, 4 on the note", "Hummerschwanz: 3,80 kg auf der Waage, 4 laut Schein", "ذيل الكركند: 3.80 كغ على الميزان، 4 في الإشعار", "Coda di astice: 3,80 kg in bilancia, 4 in bolla") }, { id: 'credits', chip: t("Beef tenderloin, 1 kg short: €63.20 back", "Rinderfilet, 1 kg zu wenig: 63,20 € zurück", "فيليه لحم البقر، نقص 1 كغ: استرداد 63.20 يورو", "Filetto di manzo, 1 kg in meno: 63,20 € indietro") }, { id: 'invoice-approval', chip: t("Lobster tail: 9 kg invoiced, 8 delivered", "Hummerschwanz: 9 kg berechnet, 8 geliefert", "ذيل الكركند: 9 كغ في الفاتورة، 8 مُسلّمة", "Coda di astice: 9 kg fatturati, 8 consegnati") }, { id: 'reliability', chip: t("Carnes Ribeiro: late 7 of the last 10 weeks", "Carnes Ribeiro: 7 der letzten 10 Wochen zu spät", "Carnes Ribeiro: تأخر في 7 من آخر 10 أسابيع", "Carnes Ribeiro: in ritardo 7 delle ultime 10 settimane") }],
  faq: [{ faqId: 'credits' }, { faqId: 'price' }, { faqId: 'scan' }],
};
