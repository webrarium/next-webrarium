/**
 * Extra sections for the "Тобі Можна" jewellery store case (tobimozhna.com).
 * Facts come from the live store (catalogue, pages, product options) and from our own work on it
 * (Shopify theme, Nova Poshta + Monobank automation, SEO and analytics setup).
 */
type L = "uk" | "en";
const t = (text: string) => ({ type: "text", text });
const doc = (...paras: string[]) => ({ type: "doc", content: paras.map((p) => ({ type: "paragraph", content: [t(p)] })) });
const B = "https://tobimozhna.com/cdn/shop/files/";

export const TM_SLUG = "development-of-an-online-store-for-a-jewelry-brand";

export function tmInject(l: L) {
  const en = l === "en";
  const pre = en ? "/en" : "";
  let n = 0;
  const id = (k: string) => `tm-${k}-${++n}`;
  const card = (uk: string, ukD: string, enT: string, enD: string) => ({
    _uid: id("c"),
    component: "service_details_card",
    title: en ? enT : uk,
    description: doc(en ? enD : ukD),
  });
  const need = (uk: string, ukD: string, enT: string, enD: string) => ({
    _uid: id("n"),
    component: "service_need_card",
    title: en ? enT : uk,
    description: doc(en ? enD : ukD),
  });

  const shopify = {
    _uid: id("d"),
    component: "service_details",
    title: en ? "Shopify online store: what we built" : "Інтернет-магазин на Shopify: що ми зробили",
    service_details_cards: [
      card("Тема Shopify під бренд", "Власна тема на Liquid у мінімалістичному стилі бренду: великі фото, багато повітря, акцент на прикрасах і маніфесті.",
        "A brand-made Shopify theme", "A custom Liquid theme in the brand's minimal style: large photos, plenty of space, focus on the jewellery and the manifesto."),
      card("Каталог за типом прикрас", "Колекції «Вуха», «Шия», «Пальці», «Ніс», «Зап'ястя» й «Набори» замість однієї довгої стрічки: покупець одразу йде до свого типу прикрас.",
        "Catalogue by jewellery type", "Ears, Neck, Fingers, Nose, Wrist and Sets collections instead of one long feed, so shoppers go straight to the type they want."),
      card("Картка товару, що продає", "Галерея з макрофото й фото на моделях, варіанти «срібло чи позолота» та розмір в одному списку, таблиця розмірів і історія кожної прикраси.",
        "A product page that sells", "A gallery with macro and on-model shots, silver or gold and size in one selector, a size chart and the story behind every piece."),
      card("Купити в 1 клік", "Поруч із кошиком кнопка швидкого замовлення: для покупки однієї прикраси не потрібно проходити весь checkout.",
        "One-click purchase", "Next to Add to cart there's a quick-order button, so buying a single piece doesn't require the full checkout."),
      card("Двомовний магазин", "Українська й англійська версії з перемикачем UA / EN для покупців з-за кордону.",
        "Bilingual store", "Ukrainian and English versions with a UA / EN switch for buyers abroad."),
      card("Сторінки, що знімають сумніви", "Догляд за прикрасами, як обрати розмір, доставка й повернення, упаковка, подарунковий сертифікат, відео й FAQ.",
        "Pages that remove doubts", "Jewellery care, size guide, delivery and returns, packaging, gift certificate, videos and FAQ."),
    ],
  };

  const gallery = {
    _uid: id("g"),
    component: "case_gallery",
    title: en ? "What the store looks like" : "Як виглядає магазин",
    text: en
      ? "Screens from tobimozhna.com and photos from the catalogue: the store is built around photography, so the interface stays quiet."
      : "Екрани tobimozhna.com і фото з каталогу: магазин побудований навколо фотографії, тому інтерфейс лишається тихим.",
    screens: [
      { src: "/cases/tobimozhna/home.webp", w: 1474, h: 740, alt: en ? "Tobi Mozhna store home page" : "Головна сторінка магазину Тобі Можна", caption: en ? "Home page" : "Головна" },
      { src: "/cases/tobimozhna/catalog.webp", w: 1474, h: 740, alt: en ? "Jewellery catalogue on Shopify" : "Каталог прикрас на Shopify", caption: en ? "Catalogue" : "Каталог" },
      { src: "/cases/tobimozhna/product.webp", w: 1474, h: 740, alt: en ? "Product page with variants and one-click purchase" : "Картка товару з варіантами й покупкою в 1 клік", caption: en ? "Product page" : "Картка товару" },
    ],
    photos: [
      ["026.jpg", "Каблучка ВИБІР", "VYBIR ring"],
      ["4F48E421-6020-4945-91BE-12C1DF3EE63E.jpg", "Моносережка ОПОРА і кафа ВАГОМІСТЬ", "OPORA ear cuff"],
      ["WomanJewelry5406copy.jpg", "Благодійна підвіска ТОБІ МОЖНА", "TOBI MOZHNA charity pendant"],
      ["6C5A0184.jpg", "Підвіска СИНЕРГІЯ", "SYNERGIA pendant"],
      ["3_256bc0b2-0fdf-4e80-acc7-50e7991dddd1.jpg", "Підвіска СМІЛИВІСТЬ", "SMILYVIST pendant"],
      ["Tobi_Mozhna4013.jpg", "Каблучка ЛЮБОВ БЕЗ УМОВ", "LIUBOV BEZ UMOV ring"],
      ["C6D11C57-8E13-4148-A69F-3E9A5F2D91B7.jpg", "Браслет СИНЕРГІЯ", "SYNERGIA bracelet"],
      ["2Q6A3192_Large_e9abcc60-1155-44cb-9dd8-baaa23d87973.jpg", "Підвіска Тризуб", "Tryzub pendant"],
    ].map(([f, uk, enN]) => ({ src: `${B}${f}?width=700`, alt: en ? `${enN}, Tobi Mozhna` : `${uk}, Тобі Можна` })),
  };

  const ops: { _uid: string; component: string; title: string; service_details_cards: any[] } = {
    _uid: id("o"),
    component: "service_details",
    title: en ? "E-commerce automation: shipping and payments" : "Автоматизація e-commerce: доставка й оплата",
    service_details_cards: [
      card("ТТН створюється й друкується сама", "Нове замовлення в Shopify одразу стає накладною: сервіс заповнює її даними покупця, створює ТТН через API Нової пошти й сам відправляє на принтер. Менеджеру лишається взяти готову наклейку й запакувати посилку. Це понад 1 000 ТТН на місяць і приблизно 65 годин ручної роботи, які менеджер більше не витрачає (з розрахунку близько 4 хвилин на одну накладну).",
        "Waybills created and printed automatically", "Every new Shopify order turns straight into a waybill: the service fills in the buyer's details, creates it through the Nova Poshta API and sends it to the printer. The manager just takes the ready label and packs the parcel. That is over 1,000 shipments a month and roughly 65 hours of manual work the manager no longer does (at about 4 minutes per waybill)."),
      card("Оплата через Monobank", "Покупець отримує посилання на оплату Monobank, а статус оплати повертається в замовлення.",
        "Payments via Monobank", "The customer receives a Monobank payment link, and the payment status comes back to the order."),
      card("Власний сервіс, а не застосунок", "Інтеграція працює як окремий сервіс на Render з кодом у GitHub: без щомісячної плати за застосунок і з повним контролем.",
        "Our own service, not an app", "The integration runs as a standalone service on Render with code on GitHub: no monthly app fee and full control."),
    ],
  };
  // last card links to the dedicated service page
  ops.service_details_cards.push({
    _uid: id("c"),
    component: "service_details_card",
    title: en ? "How it works" : "Як це влаштовано",
    description: {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            t(en ? "Read more on the " : "Детальніше на сторінці "),
            { type: "text", text: en ? "Shopify shipping automation" : "автоматизації Shopify і Нової пошти", marks: [{ type: "link", attrs: { href: `${pre}/services/shopify-nova-poshta-automation`, linktype: "url" } }] },
            t(en ? " page." : "."),
          ],
        },
      ],
    } as any,
  });

  const invoices = {
    _uid: id("i"),
    component: "case_text",
    title: en ? "Partner invoices straight from Shopify stock" : "Накладні для магазинів-партнерів зі складу Shopify",
    parts: en
      ? [
          {
            p: [
              "Tobi Mozhna jewellery isn't sold only on the website: the brand also hands some pieces to partner shops on consignment. Every handover needs a document with products, prices and company details. It used to be filled in by hand in Excel, while stock in Shopify was changed separately.",
              "We built a web app that makes it **one action**. Pick the pieces, press a button, and the stock is written off while the document is ready to download.",
            ],
            cards: [
              { h: "The list can be dictated", text: "\"Ring, seventeen and a half, two pieces\" said in Ukrainian becomes a line in the invoice. You can also paste a list from a messenger or Excel. If a size or plating is missing, the app asks instead of guessing." },
              { h: "The document in three formats", text: "XLSX, PDF and CSV in the form the brand is used to. The partner's discount is calculated automatically, and every shop has its own card with details." },
              { h: "Stock always adds up", text: "You can't hand over more than there is in stock. Pressing the button twice won't write off a piece twice, and a cancelled invoice returns the jewellery to Shopify." },
              { h: "On a computer or a phone", text: "The app can be added to the home screen, so an invoice can be made right at the partner's display." },
            ],
          },
          { p: ["The brand created its first real invoices the same day we started. If your store also hands goods to partners or keeps such documents by hand, see our [business process automation](/en/services/business-automation)."] },
        ]
      : [
          {
            p: [
              "Прикраси «Тобі Можна» продаються не лише на сайті: частину бренд передає магазинам-партнерам на комісію. На кожну передачу потрібен акт із товарами, цінами й реквізитами. Раніше його заповнювали в Excel, а залишки в Shopify змінювали окремо.",
              "Ми зробили вебдодаток, де це **одна дія**. Обрали прикраси, натиснули кнопку, і товар списано зі складу, а документ готовий до завантаження.",
            ],
            cards: [
              { h: "Список можна надиктувати", text: "«Каблучка, сімнадцять з половиною, дві штуки» стає рядком у накладній. Можна й вставити список із месенджера чи Excel. Якщо бракує розміру або покриття, додаток перепитає, а не вгадає." },
              { h: "Документ у трьох форматах", text: "XLSX, PDF і CSV за формою, до якої бренд звик. Знижка партнера рахується сама, а реквізити кожного магазину збережені в його картці." },
              { h: "Залишки завжди сходяться", text: "Не можна передати більше, ніж є на складі. Повторне натискання не спише товар двічі, а скасована накладна повертає прикраси в Shopify." },
              { h: "З комп'ютера чи телефона", text: "Додаток можна додати на головний екран, тож накладну легко оформити просто біля вітрини партнера." },
            ],
          },
          { p: ["Перші справжні накладні бренд створив того ж дня, коли ми почали роботу. Якщо ваш магазин теж передає товар партнерам або веде такі документи вручну, подивіться нашу [автоматизацію бізнес-процесів](/services/business-automation)."] },
        ],
  };

  const seo = {
    _uid: id("s"),
    component: "service_need",
    media: "",
    title: en ? "SEO and analytics for a jewellery store" : "SEO й аналітика ювелірного магазину",
    cards: [
      need("Семантика", "Зібрали запити покупців прикрас у Keyword Planner і Ahrefs: срібні каблучки, сережки, кафи, підвіски, прикраси з позолотою.",
        "Keyword research", "We gathered shoppers' queries in Keyword Planner and Ahrefs: silver rings, earrings, ear cuffs, pendants, gold-plated jewellery."),
      need("Структура під запити", "Колекції й назви категорій відповідають тому, як люди шукають прикраси, а не внутрішнім назвам бренду.",
        "Query-led structure", "Collections and category names follow how people search for jewellery, not the brand's internal names."),
      need("Картки товарів", "Унікальні title й description, матеріал і покриття в описі, alt-тексти фото та розмітка Product.",
        "Product pages", "Unique titles and descriptions, material and plating in the copy, image alt text and Product markup."),
      need("Аналітика й реклама", "GA4 з електронною торгівлею, Google Search Console і Google Ads: видно, з яких запитів і кампаній приходять покупки.",
        "Analytics and ads", "GA4 e-commerce tracking, Google Search Console and Google Ads show which queries and campaigns bring purchases."),
    ],
  };

  return [
    { after: "project_headline", blocks: [shopify] },
    { after: "project_challenge_and_instruments", blocks: [gallery] },
    { after: "project_results", blocks: [ops, invoices, seo] },
  ];
}

export const TM_FAQ_EXTRA = [
  {
    q: { uk: "Чи можна робити накладні прямо з Shopify?", en: "Can invoices be made straight from Shopify stock?" },
    a: {
      uk: "Стандартно Shopify не створює актів прийому-передачі для партнерів, тому для Тобі Можна ми зробили окремий додаток. Товари обирають із каталогу магазину, а він створює документ і одразу зменшує залишки.",
      en: "Shopify doesn't create consignment handover documents for partners by default, so we built a separate app for Tobi Mozhna. Products are picked from the store's catalogue, and the app creates the document and reduces the stock at once.",
    },
  },
  {
    q: { uk: "Як вести облік товару, переданого магазинам на комісію?", en: "How do you keep track of goods handed to shops on consignment?" },
    a: {
      uk: "Кожна передача має номер, дату, партнера й перелік товарів, а історія зберігається в одному місці. Якщо накладну скасувати, прикраси повертаються на склад Shopify.",
      en: "Every handover has a number, date, partner and list of products, and the history is kept in one place. If an invoice is cancelled, the jewellery goes back to Shopify stock.",
    },
  },
  {
    q: { uk: "Чи можна підключити Нову пошту й Monobank до Shopify?", en: "Can Nova Poshta and Monobank be connected to Shopify?" },
    a: {
      uk: "Так. Готових офіційних інтеграцій немає, тому для Тобі Можна ми зробили власний сервіс: ТТН створюється через API Нової пошти й одразу друкується, а оплата проходить через посилання Monobank.",
      en: "Yes. There are no official integrations, so for Tobi Mozhna we built our own service: waybills are created through the Nova Poshta API and printed right away, and payment goes through a Monobank link.",
    },
  },
  {
    q: { uk: "Чи можна зробити ювелірний магазин двомовним?", en: "Can a jewellery store be bilingual?" },
    a: {
      uk: "Так, Shopify підтримує кілька мов. Тобі Можна працює українською та англійською з окремими URL для кожної мови.",
      en: "Yes, Shopify supports multiple languages. Tobi Mozhna runs in Ukrainian and English with separate URLs for each language.",
    },
  },
];
