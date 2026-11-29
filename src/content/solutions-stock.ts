// Stock and waste (round 4, 24 Nov 2026): Stock levels, Expiring soon and Waste and breakage, as in the demo.
// Every feature is a row with its own clip (public/media/film/<lang>/<key>-<row>-{desk,phone}.mp4).
import type { Solution } from './solutions';
import pageStock from '../assets/photos/stock-shelf.jpg';
import pageExpiry from '../assets/photos/forecast-produce.jpg';
import pageWaste from '../assets/photos/waste-bin.jpg';
import tileStock from '../assets/photos/stock-chef.jpg';
import tileExpiry from '../assets/photos/sales-buffet.jpg';
import tileWaste from '../assets/photos/why-chef.jpg';

const t = (en: string, de: string, ar: string, it: string) => ({ en, de, ar, it });

export const stockWaste: Record<'stock' | 'expiry' | 'waste', Solution> = {
  stock: {
    key: 'stock',
    icon: 'package',
    tone: 'teal',
    mark: t('really', 'wirklich', 'فعلًا', 'davvero'),
    pagePhoto: pageStock,
    pagePhotoFocus: '50% 60%',
    name: t('Stock levels', 'Bestand', 'مستويات المخزون', 'Livelli di scorta'),
    menu: t('Know what runs out first.', 'Wissen, was zuerst ausgeht.', 'اعرف ما ينفد أولًا.', 'Sai cosa finisce per primo.'),
    headline: t('What’s really on your shelf?', 'Was steht wirklich im Regal?', 'ما الموجود فعلًا على رفوفك؟', 'Cosa c’è davvero sullo scaffale?'),
    intro: t('See what runs out before the next delivery, and order it from the same screen.', 'Sehen Sie, was vor der nächsten Lieferung ausgeht, und bestellen Sie es auf demselben Bildschirm.', 'اعرف ما ينفد قبل التوريد التالي، واطلبه من الشاشة نفسها.', 'Vedi cosa finisce prima della prossima consegna e ordinalo dalla stessa schermata.'),
    detail: {
      figure: t('€159', '159 €', '€159', '159 €'),
      label: t('at risk before lunch tomorrow', 'gefährdet vor dem Mittagessen morgen', 'معرّضة للخطر قبل غداء الغد', 'a rischio prima del pranzo di domani'),
      rows: [
        { k: t('Wagyu beef mince', 'Wagyu-Hackfleisch', 'لحم واغيو المفروم', 'Carne macinata di wagyu'), v: t('Order today', 'Heute bestellen', 'اطلب اليوم', 'Ordina oggi') },
        { k: t('Items running low', 'Artikel werden knapp', 'أصناف على وشك النفاد', 'Articoli in esaurimento'), v: t('8', '8', '8', '8') },
        { k: t('Stock on hand, estimated', 'Bestand, geschätzt', 'المخزون المتاح، تقديري', 'Scorte in magazzino, stimate'), v: t('€28,393', '28.393 €', '€28,393', '28.393 €') },
      ],
    },
    compare: {
      without: [
        t('Stock is counted on paper, once a month.', 'Der Bestand wird einmal im Monat auf Papier gezählt.', 'يُجرد المخزون على الورق مرة في الشهر.', 'Le scorte si contano su carta, una volta al mese.'),
        t('An item runs out before anyone sees it coming.', 'Ein Artikel geht aus, bevor es jemand kommen sieht.', 'ينفد الصنف قبل أن يتوقعه أحد.', 'Un articolo finisce prima che qualcuno se ne accorga.'),
        t('Nobody knows what the shelves are worth today.', 'Niemand weiß, was die Regale heute wert sind.', 'لا أحد يعرف قيمة الرفوف اليوم.', 'Nessuno sa quanto vale oggi la merce sugli scaffali.'),
      ],
      with: [
        t('Stock worked out every night from sales, deliveries and waste.', 'Der Bestand wird jede Nacht aus Verkäufen, Lieferungen und Abfall berechnet.', 'يُحسب المخزون كل ليلة من المبيعات والتوريدات والهدر.', 'Scorte calcolate ogni notte da vendite, consegne e sprechi.'),
        t('What runs out before the next delivery shows first.', 'Was vor der nächsten Lieferung ausgeht, steht ganz oben.', 'ما ينفد قبل التوريد التالي يظهر أولًا.', 'Ciò che finisce prima della prossima consegna compare per primo.'),
        t('Order it from the same screen.', 'Bestellt wird auf demselben Bildschirm.', 'واطلبه من الشاشة نفسها.', 'Lo ordini dalla stessa schermata.'),
      ],
    },
    see: [
      { title: t('Critical, low or fine', 'Kritisch, niedrig oder in Ordnung', 'حرج أو منخفض أو جيد', 'Critico, basso o a posto'), text: t('Your whole stock at a glance, worked out every night.', 'Ihr ganzer Bestand auf einen Blick, jede Nacht neu berechnet.', 'مخزونك كله بنظرة واحدة، يُحسب كل ليلة.', 'Tutte le scorte a colpo d’occhio, calcolate ogni notte.') },
      { title: t('Critical items', 'Kritische Artikel', 'الأصناف الحرجة', 'Articoli critici'), text: t('An order placed today would arrive too late.', 'Eine heute aufgegebene Bestellung käme zu spät.', 'طلب يُرسل اليوم سيصل متأخرًا.', 'Un ordine fatto oggi arriverebbe troppo tardi.') },
      { title: t('Order now', 'Jetzt bestellen', 'اطلب الآن', 'Ordina ora'), text: t('The suggested quantity from the usual supplier, sent for approval.', 'Die vorgeschlagene Menge beim üblichen Lieferanten, zur Freigabe geschickt.', 'الكمية المقترحة من المورّد المعتاد، تُرسل للموافقة.', 'La quantità suggerita dal fornitore abituale, inviata per l’approvazione.') },
    ],
    more: [
      {
        points: [
          t('Food, beverage and inventory, each item with what is left and when it runs out.', 'Speisen, Getränke und Inventar, jeder Artikel mit Restmenge und wann er ausgeht.', 'الأطعمة والمشروبات والمستلزمات، كل صنف مع المتبقي منه وموعد نفاده.', 'Cibo, bevande e inventario, ogni articolo con quanto resta e quando finisce.'),
          t('Stock valued with the method your hotel chooses.', 'Bewertet nach der Methode, die Ihr Hotel wählt.', 'يُقيَّم المخزون بالطريقة التي يختارها فندقك.', 'Scorte valorizzate con il metodo scelto dal tuo hotel.'),
        ],
      },
    ],
    photo: tileStock,
    photoFocus: '50% 40%',
    tilePoints: [
      t('What runs out before the next delivery.', 'Was vor der nächsten Lieferung ausgeht.', 'ما ينفد قبل التوريد التالي.', 'Cosa finisce prima della prossima consegna.'),
      t('Requisitions from outlets, read from a paper slip.', 'Anforderungen der Outlets, auch vom Papierzettel gelesen.', 'طلبات المنافذ، تُقرأ من ورقة الطلب.', 'Richieste dei punti vendita, lette dal foglio di carta.'),
      t('Recipe costs, and an alert when a price cuts a margin.', 'Rezeptkosten, und ein Hinweis, wenn ein Preis die Marge senkt.', 'تكاليف الوصفات، وتنبيه عندما يخفض سعر هامشًا.', 'Costi delle ricette, e un avviso quando un prezzo taglia un margine.'),
    ],
    rows: [
      {
        id: 'requisitions',
        icon: 'clipboard-list',
        film: 'stock-requisitions',
        name: t('Requisitions and transfers', 'Anforderungen und Umbuchungen', 'طلبات الصرف والتحويلات', 'Richieste e trasferimenti'),
        line: t('Outlets ask the main store, and pay for what it issues.', 'Outlets fordern beim Hauptlager an und zahlen, was es ausgibt.', 'تطلب المنافذ من المخزن الرئيسي، وتدفع ثمن ما يصرفه.', 'I punti vendita chiedono al magazzino centrale e pagano ciò che emette.'),
        points: [
          t('An outlet asks in Tyll, or photographs its paper slip. Tyll reads it, the storekeeper confirms.', 'Ein Outlet fordert in Tyll an oder fotografiert seinen Papierzettel. Tyll liest ihn, der Lagerist bestätigt.', 'يطلب المنفذ عبر Tyll، أو يصوّر ورقة الطلب. يقرأها Tyll، ويؤكدها أمين المخزن.', 'Un punto vendita chiede in Tyll o fotografa il foglio di carta. Tyll lo legge, il magazziniere conferma.'),
          t('Fixed rules turn the slip into stock units, for example 1 kg of lemons is about 8 lemons and a bottle of gin is 70 cl.', 'Feste Regeln rechnen den Zettel in Lagereinheiten um, zum Beispiel 1 kg Zitronen sind etwa 8 Zitronen und eine Flasche Gin 70 cl.', 'تحوّل قواعد ثابتة الورقة إلى وحدات المخزون، فمثلًا 1 كغ من الليمون يساوي نحو 8 ليمونات.', 'Regole fisse convertono il foglio in unità di magazzino, per esempio 1 kg di limoni sono circa 8 limoni e una bottiglia di gin è 70 cl.'),
          t('It becomes a requisition to the main store, and the outlet is charged when the store issues it.', 'Daraus wird eine Anforderung an das Hauptlager, und das Outlet wird belastet, wenn das Lager ausgibt.', 'تصبح طلب صرف إلى المخزن الرئيسي، ويُحمَّل المنفذ التكلفة عند الصرف.', 'Diventa una richiesta al magazzino centrale, e il punto vendita paga quando il magazzino emette.'),
          t('Stock issued without a request, or above it, is flagged to check. It is not proof of anything.', 'Ware, die ohne oder über eine Anforderung hinaus ausgegeben wird, wird zur Prüfung markiert. Ein Beweis ist das nicht.', 'ما يُصرف دون طلب أو بأكثر منه يُعلَّم للتحقق، وليس دليلًا على شيء.', 'La merce emessa senza richiesta, o oltre, viene segnalata da controllare. Non è una prova.'),
        ],
      },
      {
        id: 'expected',
        icon: 'gauge',
        film: 'stock-expected',
        name: t('Expected against actual', 'Soll gegen Ist', 'المتوقع مقابل الفعلي', 'Atteso contro reale'),
        line: t('What should be left, against what was counted.', 'Was übrig sein sollte, gegen das, was gezählt wurde.', 'ما يجب أن يتبقى، مقابل ما تم عدّه.', 'Cosa dovrebbe restare, contro cosa è stato contato.'),
        points: [
          t('Stock used per day comes from the recipes of what sold, plus logged waste.', 'Der Verbrauch pro Tag ergibt sich aus den Rezepten des Verkauften plus erfasstem Abfall.', 'الاستهلاك اليومي يأتي من وصفات ما بيع، مضافًا إليه الهدر المسجّل.', 'Il consumo al giorno viene dalle ricette di ciò che è stato venduto, più gli sprechi registrati.'),
          t('Gaps over 5% and over €5 are highlighted.', 'Abweichungen über 5 % und über 5 € werden hervorgehoben.', 'تُبرَز الفروق التي تتجاوز 5% و5 يورو.', 'Gli scarti oltre il 5% e oltre 5 € sono evidenziati.'),
        ],
      },
      {
        id: 'recipes',
        icon: 'chef-hat',
        film: 'stock-recipes',
        name: t('Recipes and costs', 'Rezepte und Kosten', 'الوصفات والتكاليف', 'Ricette e costi'),
        line: t('What each dish costs to make, at today’s prices.', 'Was jedes Gericht kostet, zu heutigen Preisen.', 'كم يكلّف تحضير كل طبق، بأسعار اليوم.', 'Quanto costa ogni piatto, ai prezzi di oggi.'),
        points: [
          t('Cost per portion at today’s prices, every ingredient with its price, against the selling price, with gross profit, margin and cost change.', 'Kosten pro Portion zu heutigen Preisen, jede Zutat mit Preis, gegen den Verkaufspreis, mit Rohertrag, Marge und Kostenänderung.', 'تكلفة الحصة بأسعار اليوم، وكل مكوّن بسعره، مقابل سعر البيع، مع إجمالي الربح والهامش وتغير التكلفة.', 'Costo per porzione ai prezzi di oggi, ogni ingrediente con il suo prezzo, contro il prezzo di vendita, con utile lordo, margine e variazione del costo.'),
          t('Photograph a recipe card to add it. A whole sea bass gives about 45% fillet, house sub-recipes are linked, and “a handful of parsley” is flagged as a rule of thumb.', 'Fotografieren Sie eine Rezeptkarte, um sie anzulegen. Ein ganzer Wolfsbarsch ergibt etwa 45 % Filet, Grundrezepte des Hauses werden verknüpft, und „eine Handvoll Petersilie“ wird als Faustregel markiert.', 'صوّر بطاقة الوصفة لإضافتها. سمكة قاروص كاملة تعطي نحو 45% فيليه، وتُربط الوصفات الفرعية للمطبخ، و«حفنة من البقدونس» تُعلَّم كتقدير تقريبي.', 'Fotografa una scheda ricetta per aggiungerla. Un branzino intero dà circa il 45% di filetto, le basi della casa vengono collegate e “una manciata di prezzemolo” è segnalata come regola a occhio.'),
          t('Then cost per plate and margin. A person checks every field before it is saved.', 'Danach Kosten pro Teller und Marge. Ein Mensch prüft jedes Feld, bevor es gespeichert wird.', 'ثم تكلفة الطبق والهامش. يراجع شخص كل حقل قبل حفظه.', 'Poi costo per piatto e margine. Una persona controlla ogni campo prima che venga salvato.'),
        ],
      },
      {
        id: 'menu-photo',
        icon: 'scroll-text',
        film: 'stock-menu-photo',
        name: t('Menu photo', 'Foto der Speisekarte', 'صورة قائمة الطعام', 'Foto del menù'),
        line: t('Photograph the menu. Only the differences show.', 'Speisekarte fotografieren. Nur die Unterschiede erscheinen.', 'صوّر القائمة. تظهر الفروق فقط.', 'Fotografa il menù. Compaiono solo le differenze.'),
        points: [
          t('Tyll reads dishes and prices and compares them with the till, for example “the till says €9.00, which is right?”', 'Tyll liest Gerichte und Preise und vergleicht sie mit der Kasse, zum Beispiel „Die Kasse sagt 9,00 €, was stimmt?“', 'يقرأ Tyll الأطباق والأسعار ويقارنها بنظام نقاط البيع، مثل «نظام نقاط البيع يقول 9.00 يورو، أيّهما الصحيح؟»', 'Tyll legge piatti e prezzi e li confronta con la cassa, per esempio “la cassa dice 9,00 €, quale è giusto?”'),
        ],
      },
      {
        id: 'menu-sync',
        icon: 'refresh-ccw',
        film: 'stock-menu-sync',
        name: t('Menu sync', 'Abgleich der Speisekarte', 'مزامنة القائمة', 'Sincronizzazione del menù'),
        line: t('The till’s menu, read each morning.', 'Die Speisekarte der Kasse, jeden Morgen gelesen.', 'قائمة نظام نقاط البيع، تُقرأ كل صباح.', 'Il menù della cassa, letto ogni mattina.'),
        points: [
          t('Each morning Tyll reads the menu from the till for each outlet connected to it: new dishes, price changes and dishes removed.', 'Jeden Morgen liest Tyll die Speisekarte jedes angebundenen Outlets aus der Kasse: neue Gerichte, Preisänderungen und entfernte Gerichte.', 'كل صباح يقرأ Tyll القائمة من نظام نقاط البيع لكل منفذ متصل به: أطباق جديدة، وتغييرات الأسعار، وأطباق أُزيلت.', 'Ogni mattina Tyll legge il menù dalla cassa per ogni punto vendita collegato: piatti nuovi, prezzi cambiati e piatti tolti.'),
          t('New dishes are listed until they have a recipe. Margins use the new price.', 'Neue Gerichte bleiben gelistet, bis sie ein Rezept haben. Margen rechnen mit dem neuen Preis.', 'تبقى الأطباق الجديدة في القائمة حتى تُضاف وصفتها. وتُحسب الهوامش بالسعر الجديد.', 'I piatti nuovi restano in elenco finché non hanno una ricetta. I margini usano il nuovo prezzo.'),
        ],
      },
      {
        id: 'margin',
        icon: 'percent',
        film: 'stock-margin',
        name: t('Margin alerts', 'Margen-Hinweise', 'تنبيهات الهامش', 'Avvisi sul margine'),
        line: t('A price rise, worked through the recipe.', 'Eine Preiserhöhung, durch das Rezept gerechnet.', 'ارتفاع في السعر، محسوب عبر الوصفة.', 'Un aumento di prezzo, calcolato sulla ricetta.'),
        points: [
          t('When a supplier price cuts a dish’s margin by 3 points or more, the F&B director and the head chef get an alert.', 'Senkt ein Lieferantenpreis die Marge eines Gerichts um 3 Punkte oder mehr, erhalten F&B-Direktor und Küchenchef einen Hinweis.', 'عندما يخفض سعر مورّد هامش طبق بـ 3 نقاط أو أكثر، يصل تنبيه إلى مدير الأغذية والمشروبات ورئيس الطهاة.', 'Quando un prezzo del fornitore taglia il margine di un piatto di 3 punti o più, il direttore F&B e lo chef ricevono un avviso.'),
          t('For example lobster tail from €85 to €98 per kg takes lobster linguine down 5 points, a few hundred euros a month at current sales.', 'Zum Beispiel Hummerschwanz von 85 € auf 98 € pro kg: Hummer-Linguine verlieren 5 Punkte, einige hundert Euro im Monat bei heutigen Verkäufen.', 'مثلًا ذيل الكركند من 85 إلى 98 يورو للكيلو يخفض هامش لينغويني الكركند 5 نقاط، بضع مئات من اليوروهات شهريًا بالمبيعات الحالية.', 'Per esempio la coda di aragosta da 85 € a 98 € al kg porta le linguine all’aragosta giù di 5 punti, qualche centinaio di euro al mese alle vendite attuali.'),
          t('Four options, each with the margin it gives: raise the price, switch supplier, adjust the portion or accept. The decision is recorded with a name and the time.', 'Vier Möglichkeiten, jede mit der Marge, die sie ergibt: Preis erhöhen, Lieferant wechseln, Portion anpassen oder akzeptieren. Die Entscheidung wird mit Name und Uhrzeit gespeichert.', 'أربعة خيارات، لكل منها الهامش الذي يعطيه: رفع السعر، أو تغيير المورّد، أو تعديل الحصة، أو القبول. ويُسجَّل القرار مع الاسم والوقت.', 'Quattro opzioni, ognuna con il margine che dà: alzare il prezzo, cambiare fornitore, ridurre la porzione o accettare. La decisione è registrata con nome e ora.'),
        ],
      },
    ],
  },

  expiry: {
    key: 'expiry',
    icon: 'calendar-clock',
    tone: 'teal',
    mark: t('expires', 'läuft ab', 'تنتهي صلاحيته', 'scade'),
    pagePhoto: pageExpiry,
    pagePhotoFocus: '50% 50%',
    name: t('Expiring soon', 'Läuft bald ab', 'ينتهي قريباً', 'In scadenza'),
    menu: t('Use it before it expires.', 'Verbrauchen, bevor es abläuft.', 'استخدمه قبل أن تنتهي صلاحيته.', 'Usalo prima che scada.'),
    headline: t('What expires before you use it?', 'Was läuft ab, bevor Sie es verbrauchen?', 'ما الذي تنتهي صلاحيته قبل أن تستخدمه؟', 'Cosa scade prima che tu lo usi?'),
    intro: t('Every batch with its use-by date, and what to do with it before it reaches the bin.', 'Jede Charge mit ihrem Verbrauchsdatum, und was damit zu tun ist, bevor sie im Müll landet.', 'كل دفعة مع تاريخ انتهاء صلاحيتها، وما يجب فعله بها قبل أن تصل إلى سلة المهملات.', 'Ogni lotto con la sua data di scadenza, e cosa farne prima che finisca nel bidone.'),
    detail: {
      figure: t('€71', '71 €', '€71', '71 €'),
      label: t('of brioche buns expired on the shelf', 'Brioche-Brötchen, im Regal abgelaufen', 'من خبز البريوش انتهت صلاحيته على الرف', 'di panini brioche scaduti sullo scaffale'),
      rows: [
        { k: t('Units left', 'Übrige Stück', 'الوحدات المتبقية', 'Pezzi rimasti'), v: t('56', '56', '56', '56') },
        { k: t('To use by tomorrow', 'Bis morgen zu verbrauchen', 'للاستخدام قبل الغد', 'Da usare entro domani'), v: t('5', '5', '5', '5') },
        { k: t('Already expired', 'Bereits abgelaufen', 'منتهية الصلاحية بالفعل', 'Già scaduti'), v: t('3', '3', '3', '3') },
      ],
    },
    compare: {
      without: [
        t('Use-by dates sit on labels nobody checks.', 'Verbrauchsdaten stehen auf Etiketten, die niemand prüft.', 'تواريخ الصلاحية على ملصقات لا يراجعها أحد.', 'Le scadenze stanno su etichette che nessuno controlla.'),
        t('Food is found expired, then thrown away.', 'Ware wird abgelaufen gefunden und weggeworfen.', 'يُكتشف الطعام منتهي الصلاحية ثم يُرمى.', 'Il cibo si trova scaduto, poi si butta.'),
        t('The loss shows at month end, if at all.', 'Der Verlust zeigt sich am Monatsende, wenn überhaupt.', 'تظهر الخسارة في نهاية الشهر، إن ظهرت.', 'La perdita emerge a fine mese, se emerge.'),
      ],
      with: [
        t('Every batch with its use-by date.', 'Jede Charge mit ihrem Verbrauchsdatum.', 'كل دفعة مع تاريخ انتهاء صلاحيتها.', 'Ogni lotto con la sua data di scadenza.'),
        t('What normal use won’t finish in time, with its value.', 'Was der normale Verbrauch nicht rechtzeitig schafft, mit seinem Wert.', 'ما لن يُستهلك في الوقت المعتاد، مع قيمته.', 'Ciò che il consumo normale non finirà in tempo, con il suo valore.'),
        t('What to do with it first, like tonight’s special.', 'Was zuerst damit zu tun ist, etwa das Tagesgericht heute Abend.', 'ما يجب فعله به أولًا، مثل طبق الليلة الخاص.', 'Cosa farne prima, come il piatto speciale di stasera.'),
      ],
    },
    see: [
      { title: t('Use today', 'Heute verbrauchen', 'استخدمه اليوم', 'Da usare oggi'), text: t('What expires by tomorrow, and what has already expired.', 'Was bis morgen abläuft, und was schon abgelaufen ist.', 'ما تنتهي صلاحيته بحلول الغد، وما انتهت صلاحيته بالفعل.', 'Cosa scade entro domani, e cosa è già scaduto.') },
      { title: t('What normal use won’t finish', 'Was der normale Verbrauch nicht schafft', 'ما لن يكفي الاستخدام العادي لإنهائه', 'Cosa l’uso normale non finirà'), text: t('With its value, and the quantity to use another way.', 'Mit seinem Wert und der Menge, die anders verwendet werden muss.', 'مع قيمته، والكمية التي يجب استخدامها بطريقة أخرى.', 'Con il suo valore, e la quantità da usare in altro modo.') },
      { title: t('Tonight’s special', 'Das Tagesgericht heute Abend', 'طبق الليلة الخاص', 'Il piatto del giorno di stasera'), text: t('For example sea bass fillet that won’t be used in time becomes tonight’s special.', 'Zum Beispiel Wolfsbarschfilet, das nicht rechtzeitig verbraucht wird, wird zum Tagesgericht.', 'مثلًا فيليه القاروص الذي لن يُستخدم في وقته يصبح طبق الليلة الخاص.', 'Per esempio il filetto di branzino che non verrà usato in tempo diventa il piatto di stasera.') },
    ],
    more: [
      {
        points: [
          t('Expired on the shelf is counted apart, to remove and log as waste.', 'Auf dem Regal Abgelaufenes wird getrennt gezählt, zum Entfernen und Erfassen als Abfall.', 'ما انتهت صلاحيته على الرف يُحسب منفصلًا، لإزالته وتسجيله هدرًا.', 'Lo scaduto sullo scaffale è contato a parte, da togliere e registrare come spreco.'),
        ],
      },
    ],
    photo: tileExpiry,
    photoFocus: '50% 50%',
    tilePoints: [
      t('Every batch with its use-by date.', 'Jede Charge mit Verbrauchsdatum.', 'كل دفعة مع تاريخ انتهاء صلاحيتها.', 'Ogni lotto con la sua data di scadenza.'),
      t('What normal use won’t finish, with its value.', 'Was der normale Verbrauch nicht schafft, mit Wert.', 'ما لن يكفي الاستخدام العادي لإنهائه، مع قيمته.', 'Cosa l’uso normale non finirà, con il suo valore.'),
      t('Tonight’s special, another outlet or the staff meal.', 'Tagesgericht, ein anderes Outlet oder das Personalessen.', 'طبق الليلة الخاص، أو منفذ آخر، أو وجبة الموظفين.', 'Piatto del giorno, un altro punto vendita o il pasto del personale.'),
    ],
    rows: [
      {
        id: 'batches',
        icon: 'layers',
        film: 'expiry-batches',
        name: t('Batches and use-by dates', 'Chargen und Verbrauchsdaten', 'الدفعات وتواريخ انتهاء الصلاحية', 'Lotti e date di scadenza'),
        line: t('Within 1, 2, 3 or 7 days, each with what to do.', 'In 1, 2, 3 oder 7 Tagen, jede mit dem, was zu tun ist.', 'خلال يوم أو يومين أو 3 أو 7 أيام، ولكل منها ما يجب فعله.', 'Entro 1, 2, 3 o 7 giorni, ognuno con cosa fare.'),
        points: [
          t('Batches come from deliveries, with their use-by date.', 'Chargen kommen aus den Lieferungen, mit ihrem Verbrauchsdatum.', 'تأتي الدفعات من التوريدات مع تاريخ انتهاء صلاحيتها.', 'I lotti arrivano dalle consegne, con la loro data di scadenza.'),
          t('Fixed rules suggest what to do with each: normal use first, then a transfer to the outlet that uses it most, then a special, then the staff meal.', 'Feste Regeln schlagen für jede vor, was zu tun ist: zuerst normal verbrauchen, dann an das Outlet umbuchen, das am meisten braucht, dann ein Tagesgericht, dann das Personalessen.', 'تقترح قواعد ثابتة ما يُفعل بكل دفعة: الاستخدام العادي أولًا، ثم التحويل إلى المنفذ الأكثر استخدامًا لها، ثم طبق خاص، ثم وجبة الموظفين.', 'Regole fisse suggeriscono cosa fare di ognuno: prima l’uso normale, poi un trasferimento al punto vendita che lo usa di più, poi un piatto del giorno, poi il pasto del personale.'),
        ],
      },
      {
        id: 'use-by',
        icon: 'hourglass',
        film: 'expiry-use-by',
        name: t('Use-by dates from delivery notes', 'Verbrauchsdaten vom Lieferschein', 'تواريخ الصلاحية من إشعارات التسليم', 'Scadenze dalle bolle di consegna'),
        line: t('The date on the label goes straight to Expiring soon.', 'Das Datum auf dem Etikett geht direkt zu Läuft bald ab.', 'التاريخ على الملصق ينتقل مباشرة إلى «ينتهي قريباً».', 'La data sull’etichetta va direttamente a In scadenza.'),
        points: [
          t('When the storekeeper confirms a photographed delivery note, each batch’s use-by date is saved with it.', 'Bestätigt der Lagerist einen fotografierten Lieferschein, wird das Verbrauchsdatum jeder Charge gespeichert.', 'عندما يؤكد أمين المخزن إشعار تسليم مصوّرًا، يُحفظ تاريخ صلاحية كل دفعة معها.', 'Quando il magazziniere conferma una bolla fotografata, la scadenza di ogni lotto viene salvata.'),
          t('A label photo on the line keeps the proof.', 'Ein Foto des Etiketts an der Position hält den Nachweis fest.', 'صورة الملصق على البند تحفظ الدليل.', 'Una foto dell’etichetta sulla riga conserva la prova.'),
        ],
      },
    ],
  },

  waste: {
    key: 'waste',
    icon: 'trash-2',
    tone: 'teal',
    mark: t('throw away', 'weggeworfen', 'رميت', 'buttato'),
    pagePhoto: pageWaste,
    pagePhotoFocus: '50% 62%',
    proof: { kind: 'number', card: 0 },
    name: t('Waste and breakage', 'Abfall und Bruch', 'الهدر والكسر', 'Scarti e rotture'),
    menu: t('See what waste costs you.', 'Sehen, was Abfall Sie kostet.', 'اعرف كم يكلّفك الهدر.', 'Vedi quanto ti costano gli sprechi.'),
    headline: t('What did you throw away today?', 'Was haben Sie heute weggeworfen?', 'ماذا رميت اليوم؟', 'Cosa hai buttato oggi?'),
    intro: t('Two taps: the item, then the amount. Add a reason if you want.', 'Zwei Fingertipps: der Artikel, dann die Menge. Ein Grund, wenn Sie möchten.', 'نقرتان: الصنف ثم الكمية. وأضف السبب إن أردت.', 'Due tocchi: l’articolo, poi la quantità. Aggiungi un motivo se vuoi.'),
    detail: {
      figure: t('€1,608', '1.608 €', '€1,608', '1.608 €'),
      label: t('thrown away this week', 'diese Woche weggeworfen', 'رُمي هذا الأسبوع', 'buttati questa settimana'),
      rows: [
        { k: t('Top reason: unused or dropped', 'Häufigster Grund: ungenutzt oder fallen gelassen', 'السبب الأكثر: غير مستخدم أو سقط', 'Motivo principale: non usato o caduto'), v: t('€921', '921 €', '€921', '921 €') },
        { k: t('Top item: banquet dinner menu', 'Häufigster Artikel: Bankett-Abendmenü', 'الصنف الأكثر: قائمة عشاء المأدبة', 'Articolo principale: menu cena di banchetto'), v: t('€620', '620 €', '€620', '620 €') },
        { k: t('Breakage this week', 'Bruch diese Woche', 'الكسر هذا الأسبوع', 'Rotture questa settimana'), v: t('€155', '155 €', '€155', '155 €') },
      ],
    },
    compare: {
      without: [
        t('Food goes in the bin without a record.', 'Essen landet ohne Eintrag im Müll.', 'يذهب الطعام إلى سلة المهملات دون تسجيل.', 'Il cibo finisce nel bidone senza essere registrato.'),
        t('Breakage is found at the next count.', 'Bruch fällt erst bei der nächsten Inventur auf.', 'يُكتشف الكسر عند الجرد التالي.', 'Le rotture emergono all’inventario successivo.'),
        t('Nobody can say what was thrown away, or why.', 'Niemand kann sagen, was weggeworfen wurde, oder warum.', 'لا أحد يستطيع أن يقول ما رُمي، أو لماذا.', 'Nessuno sa dire cosa è stato buttato, né perché.'),
      ],
      with: [
        t('Two taps: the item, then the amount.', 'Zwei Fingertipps: der Artikel, dann die Menge.', 'نقرتان: الصنف ثم الكمية.', 'Due tocchi: l’articolo, poi la quantità.'),
        t('Each entry with its cost, per outlet.', 'Jeder Eintrag mit seinen Kosten, pro Outlet.', 'كل إدخال مع تكلفته، لكل منفذ.', 'Ogni voce con il suo costo, per punto vendita.'),
        t('Reasons and a 30 day trend show where it comes from.', 'Gründe und ein 30-Tage-Verlauf zeigen, woher er kommt.', 'الأسباب واتجاه 30 يومًا تُظهر مصدره.', 'Motivi e andamento a 30 giorni mostrano da dove viene.'),
      ],
    },
    see: [
      { title: t('What gets thrown away', 'Was weggeworfen wird', 'ما يُرمى', 'Cosa si butta'), text: t('Tap the item, tap the amount. Two taps, with Undo.', 'Artikel antippen, Menge antippen. Zwei Fingertipps, mit Rückgängig.', 'انقر الصنف، ثم الكمية. نقرتان، مع إمكانية التراجع.', 'Tocca l’articolo, tocca la quantità. Due tocchi, con Annulla.') },
      { title: t('What each entry cost', 'Was jeder Eintrag kostet', 'كم كلّف كل إدخال', 'Quanto è costata ogni voce'), text: t('Today’s loss at a glance, and every entry with its cost.', 'Der heutige Verlust auf einen Blick, und jeder Eintrag mit seinen Kosten.', 'خسارة اليوم بنظرة واحدة، وكل إدخال بتكلفته.', 'La perdita di oggi a colpo d’occhio, e ogni voce con il suo costo.') },
      { title: t('Empty bottles', 'Leere Flaschen', 'الزجاجات الفارغة', 'Bottiglie vuote'), text: t('Scan or tap each empty. It counts as used, not as waste.', 'Jede leere Flasche scannen oder antippen. Sie zählt als verbraucht, nicht als Abfall.', 'امسح كل زجاجة فارغة أو انقرها. تُحسب مستخدمة، لا هدرًا.', 'Scansiona o tocca ogni vuoto. Conta come usato, non come spreco.') },
    ],
    more: [
      {
        points: [
          t('Food, drinks and inventory (glassware, plates, linen), waste and breakage, each per outlet.', 'Speisen, Getränke und Inventar (Gläser, Teller, Wäsche), Abfall und Bruch, jeweils pro Outlet.', 'الأطعمة والمشروبات والمستلزمات (الأكواب والأطباق والبياضات)، والهدر والكسر، لكل منفذ.', 'Cibo, bevande e inventario (bicchieri, piatti, biancheria), sprechi e rotture, per punto vendita.'),
          t('Expired is its own reason, so food that passed its date shows apart from spoilage.', 'Abgelaufen ist ein eigener Grund, so erscheint Ware nach dem Datum getrennt von Verderb.', '«منتهي الصلاحية» سبب مستقل، فيظهر الطعام الذي تجاوز تاريخه بمعزل عن التلف.', 'Scaduto è un motivo a sé, così il cibo oltre la data si vede separato dal deterioramento.'),
          t('Late entries are marked, and a correction is added without overwriting the original.', 'Späte Einträge werden markiert, und eine Korrektur wird ergänzt, ohne das Original zu überschreiben.', 'تُعلَّم الإدخالات المتأخرة، ويُضاف التصحيح دون استبدال الأصل.', 'Le voci tardive sono segnate, e una correzione si aggiunge senza sovrascrivere l’originale.'),
        ],
      },
    ],
    photo: tileWaste,
    photoFocus: '50% 50%',
    tilePoints: [
      t('Two taps: the item, then the amount.', 'Zwei Fingertipps: Artikel, dann Menge.', 'نقرتان: الصنف ثم الكمية.', 'Due tocchi: l’articolo, poi la quantità.'),
      t('Empty bottles count as used, not waste.', 'Leere Flaschen zählen als verbraucht, nicht als Abfall.', 'الزجاجات الفارغة تُحسب مستخدمة، لا هدرًا.', 'Le bottiglie vuote contano come usate, non come spreco.'),
      t('What waste cost you today and this month.', 'Was Abfall heute und diesen Monat gekostet hat.', 'كم كلّفك الهدر اليوم وهذا الشهر.', 'Quanto ti sono costati gli sprechi oggi e questo mese.'),
    ],
    rows: [
      {
        id: 'prepared',
        icon: 'cooking-pot',
        film: 'waste-prepared',
        name: t('Prepared dishes and notes', 'Zubereitete Gerichte und Notizen', 'الأطباق المحضّرة والملاحظات', 'Piatti preparati e note'),
        line: t('A whole dish, or a note on any entry.', 'Ein ganzes Gericht, oder eine Notiz zu jedem Eintrag.', 'طبق كامل، أو ملاحظة على أي إدخال.', 'Un piatto intero, o una nota su qualsiasi voce.'),
        points: [
          t('Log a prepared dish, for example a banquet menu that was not served, and its ingredients are costed for you.', 'Erfassen Sie ein zubereitetes Gericht, zum Beispiel ein nicht serviertes Bankettmenü, und seine Zutaten werden für Sie bewertet.', 'سجّل طبقًا محضّرًا، مثل قائمة مأدبة لم تُقدَّم، وتُحسب تكلفة مكوناته تلقائيًا.', 'Registra un piatto preparato, per esempio un menù di banchetto non servito, e i suoi ingredienti vengono valorizzati per te.'),
          t('Add a note to explain an entry.', 'Eine Notiz erklärt einen Eintrag.', 'أضف ملاحظة لتوضيح أي إدخال.', 'Aggiungi una nota per spiegare una voce.'),
        ],
      },
      {
        id: 'empties',
        icon: 'bottle-wine',
        film: 'waste-empties',
        name: t('Empty bottles', 'Leere Flaschen', 'الزجاجات الفارغة', 'Bottiglie vuote'),
        line: t('Scanned or tapped, counted as used.', 'Gescannt oder angetippt, als verbraucht gezählt.', 'تُمسح أو تُنقر، وتُحسب مستخدمة.', 'Scansionate o toccate, contate come usate.'),
        points: [
          t('Scan the barcode, or tap the bottle. Tapping saves it.', 'Barcode scannen oder die Flasche antippen. Antippen speichert sie.', 'امسح الرمز الشريطي، أو انقر الزجاجة. النقر يحفظها.', 'Scansiona il codice a barre, o tocca la bottiglia. Toccarla la salva.'),
          t('It counts as a bottle used, not waste, and Over pouring uses it to find drinks never billed.', 'Sie zählt als verbrauchte Flasche, nicht als Abfall, und Überausschank nutzt sie, um nie abgerechnete Getränke zu finden.', 'تُحسب زجاجة مستخدمة لا هدرًا، ويستخدمها «السكب الزائد» لإيجاد المشروبات التي لم تُحتسب.', 'Conta come bottiglia usata, non spreco, e Mescita eccessiva la usa per trovare le bevande mai battute.'),
        ],
      },
      {
        id: 'trend',
        icon: 'trending-down',
        film: 'waste-trend',
        name: t('Reasons and the 30-day trend', 'Gründe und der 30-Tage-Verlauf', 'الأسباب واتجاه 30 يومًا', 'Motivi e andamento di 30 giorni'),
        line: t('Where waste comes from, and whether it is falling.', 'Woher der Abfall kommt, und ob er sinkt.', 'من أين يأتي الهدر، وهل ينخفض.', 'Da dove vengono gli sprechi, e se calano.'),
        points: [
          t('Waste and breakage this week against last week, and the last 30 days day by day.', 'Abfall und Bruch dieser Woche gegen die letzte, und die letzten 30 Tage Tag für Tag.', 'الهدر والكسر هذا الأسبوع مقابل الماضي، وآخر 30 يومًا يومًا بيوم.', 'Sprechi e rotture di questa settimana contro la scorsa, e gli ultimi 30 giorni giorno per giorno.'),
          t('The top reason and top item, and possible reasons by outlet, worked out by fixed rules. To check, not proven.', 'Häufigster Grund und Artikel, und mögliche Gründe pro Outlet, nach festen Regeln ermittelt. Zum Prüfen, nicht bewiesen.', 'السبب الأول والصنف الأول، والأسباب المحتملة لكل منفذ وفق قواعد ثابتة. للتحقق، وليست مثبتة.', 'Il motivo e l’articolo principali, e i motivi possibili per punto vendita, con regole fisse. Da verificare, non provati.'),
        ],
      },
    ],
  },
};
