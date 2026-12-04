// The solution template's own labels, the same on every page, in every language (29 Nov 2026). Labels the site already
// had (Without Tyll, With Tyll, What changes with Tyll, More in …, Try this in the demo) come from the language files.
import { t } from './types';

export const tpl = {
  how: t('How it works', 'So funktioniert es', 'كيف يعمل', 'Come funziona'),
  everything: t('Also in {name}', 'Auch in {name}', 'أيضًا في {name}', 'Anche in {name}'),
  seeEvery: t('See every feature', 'Alle Funktionen ansehen', 'اعرض كل الميزات', 'Vedi tutte le funzioni'),
  inDemo: t('In the demo', 'In der Demo', 'في العرض التوضيحي', 'Nella demo'),
  // what a page holds besides its own feature, on the Solutions page's tile (30 Nov 2026)
  holds: t('Also here: {list}.', 'Auch hier: {list}.', 'وهنا أيضًا: {list}.', 'Anche qui: {list}.'),
  questions: t('Common questions', 'Häufige Fragen', 'أسئلة شائعة', 'Domande frequenti'),
  simulated: t('Demo hotel, simulated data', 'Demo-Hotel, simulierte Daten', 'فندق تجريبي، بيانات محاكاة', 'Hotel demo, dati simulati'),
  exampleNote: t('Example figures from the demo hotel', 'Beispielzahlen aus dem Demo-Hotel', 'أرقام توضيحية من الفندق التجريبي', 'Cifre di esempio dall’hotel demo'),
  // the close's link into the demo, worded apart from the hero's "Try this in the demo" in every language
  tryIt: t('Try it in the demo →', 'Selbst in der Demo testen →', 'جرّبه بنفسك في العرض التوضيحي ←', 'Prova tu stesso nella demo →'),
  pause: t('Pause the film', 'Film anhalten', 'إيقاف الفيلم مؤقتًا', 'Metti in pausa il filmato'),
  play: t('Play the film', 'Film abspielen', 'تشغيل الفيلم', 'Riproduci il filmato'),
  hosted: t('Hosted in the EU', 'In der EU gehostet', 'مستضاف في الاتحاد الأوروبي', 'Ospitato nell’UE'),
  // each page's own closing line (1 Dec 2026, an independent review: "See it on your own numbers." closed nine pages)
  close: {
    stock: t('See what your shelves really hold.', 'Sehen Sie, was wirklich in Ihren Regalen steht.', 'اعرف ما الذي تحمله رفوفك فعلًا.', 'Scopri cosa c’è davvero sui tuoi scaffali.'),
    forecasting: t('See tomorrow’s order before anyone writes it.', 'Sehen Sie die Bestellung für morgen, bevor jemand sie schreibt.', 'شاهد طلب الغد قبل أن يكتبه أحد.', 'Guarda l’ordine di domani prima che qualcuno lo scriva.'),
    expiry: t('See what you throw away, and why.', 'Sehen Sie, was Sie wegwerfen, und warum.', 'اعرف ما الذي ترميه، ولماذا.', 'Scopri cosa butti, e perché.'),
    finance: t('See which bills to check tomorrow morning.', 'Sehen Sie, welche Rechnungen Sie morgen früh prüfen sollten.', 'اعرف أيّ الفواتير تراجعها صباح الغد.', 'Scopri quali conti controllare domani mattina.'),
  } as Record<string, ReturnType<typeof t>>,
};
