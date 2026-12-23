/**
 * "Telegram bot development" — a dedicated landing page in code (no Storyblok).
 * Built for Search Console queries that land on the AI page today:
 *   розробник телеграм ботів · розробка телеграм бота · створення телеграм бота · телеграм бот для бізнесу
 * Same story shape as a Storyblok service, so the existing service components render it.
 */
export const TG_SLUG = "telegram-bots";

type L = "uk" | "en";
type T = { uk: string; en: string };

const ASSET = "https://a.storyblok.com/f/276513/";
const text = (t: string) => ({ type: "text", text: t });
const link = (t: string, href: string) => ({ type: "text", text: t, marks: [{ type: "link", attrs: { href, linktype: "url" } }] });
const doc = (...paras: string[]) => ({ type: "doc", content: paras.map((p) => ({ type: "paragraph", content: [text(p)] })) });
const logo = (path: string, alt: string) => ({ filename: ASSET + path, alt });
const local = (file: string, alt: string) => ({ filename: `/logos/${file}`, alt });
let uid = 0;
const id = (p: string) => `tg-${p}-${++uid}`;
const pre = (l: L) => (l === "en" ? "/en" : "");

const C = {
  title: { uk: "Розробка Telegram-ботів для бізнесу", en: "Telegram Bot Development for Business" },
  subtitle: {
    uk: "Робимо Telegram-ботів, які приймають заявки й оплати, відповідають клієнтам, показують статус замовлення й записують на послуги. Підключаємо CRM, Shopify, Google Sheets, Нову пошту та AI.",
    en: "We build Telegram bots that take requests and payments, answer customers, show order status and book appointments, connected to your CRM, Shopify, Google Sheets, carriers and AI.",
  },
  metaTitle: {
    uk: "Розробка Telegram-ботів для бізнесу під ключ | Webrarium",
    en: "Telegram Bot Development for Business | Webrarium",
  },
  metaDescription: {
    uk: "Розробка телеграм-ботів під ключ: заявки, оплата, запис, статус Нової пошти, AI-консультант. Інтеграція з CRM, Shopify і Google Sheets. Код ваш.",
    en: "Telegram bot development for business: requests, payments, bookings, order tracking and an AI assistant, connected to your CRM, Shopify and Google Sheets.",
  },
  card: {
    uk: "Боти для заявок, оплат, запису й підтримки з інтеграцією CRM та AI.",
    en: "Bots for requests, payments, bookings and support, with CRM and AI integration.",
  },
};

const INTRO = {
  headline: { uk: "Бот, який робить роботу менеджера", en: "A bot that does a manager's routine" },
  text: {
    uk: "Telegram уже встановлений у ваших клієнтів, тому бот не потребує окремого застосунку. Він відповідає одразу, вдень і вночі, збирає контакти, приймає оплату й передає людині лише те, що справді потребує людини.",
    en: "Your customers already have Telegram, so a bot needs no separate app. It replies instantly, day and night, collects contacts, takes payments and hands over to a person only what really needs one.",
  },
};

const TYPES: { title: T; text: T }[] = [
  {
    title: { uk: "Бот для заявок і продажів", en: "Lead and sales bot" },
    text: {
      uk: "Ставить кілька питань, кваліфікує клієнта, підбирає товар чи тариф і створює угоду в CRM з усіма відповідями. Від $350.",
      en: "Asks a few questions, qualifies the customer, suggests a product or plan and creates a CRM deal with all the answers. From $350.",
    },
  },
  {
    title: { uk: "Бот-магазин з оплатою", en: "Shop bot with payments" },
    text: {
      uk: "Каталог, кошик і оплата просто в чаті через Monobank, LiqPay чи WayForPay. Замовлення одразу йде в Shopify, WooCommerce чи таблицю. Від $500.",
      en: "Catalogue, cart and checkout right in the chat through your payment provider. Orders go straight to Shopify, WooCommerce or a sheet. From $500.",
    },
  },
  {
    title: { uk: "Підтримка й статус замовлення", en: "Support and order status" },
    text: {
      uk: "«Де моє замовлення?» Бот сам знаходить ТТН Нової пошти чи Укрпошти й відповідає статусом, оформлює повернення. Від $500.",
      en: "\"Where is my order?\" The bot finds the shipment with the carrier and replies with its status, and handles returns. From $500.",
    },
  },
  {
    title: { uk: "Запис і нагадування", en: "Bookings and reminders" },
    text: {
      uk: "Для клінік, салонів і консультантів: вільні слоти з Google Calendar чи CRM, запис і нагадування за день до візиту. Від $350.",
      en: "For clinics, salons and consultants: free slots from Google Calendar or your CRM, booking and a reminder the day before. From $350.",
    },
  },
  {
    title: { uk: "AI-консультант", en: "AI assistant" },
    text: {
      uk: "Розуміє довільні питання й голосові, відповідає з вашої бази знань на Claude чи ChatGPT, складне передає менеджеру. Від $600.",
      en: "Understands free-form questions and voice notes, answers from your knowledge base on Claude or ChatGPT, and hands tricky cases to a manager. From $600.",
    },
  },
  {
    title: { uk: "Бот для команди", en: "Internal team bot" },
    text: {
      uk: "Сповіщення про нові заявки й оплати, щоденні звіти з CRM чи таблиць, моніторинг цін і залишків. Від $350.",
      en: "Alerts about new requests and payments, daily reports from your CRM or sheets, price and stock monitoring. From $350.",
    },
  },
];

const STEPS: { title: T; text: T }[] = [
  {
    title: { uk: "Бриф і сценарій", en: "Brief and flow" },
    text: {
      uk: "Розбираємо, що має робити бот, і малюємо сценарій діалогу: кнопки, питання, куди йдуть дані. Узгоджуємо до розробки.",
      en: "We work out what the bot should do and map the conversation: buttons, questions, where the data goes. Agreed before development.",
    },
  },
  {
    title: { uk: "Робочий прототип", en: "Working prototype" },
    text: {
      uk: "Ви тестуєте бота у своєму Telegram ще до інтеграцій і правите тексти та логіку.",
      en: "You test the bot in your own Telegram before integrations and adjust the copy and logic.",
    },
  },
  {
    title: { uk: "Інтеграції й тести", en: "Integrations and tests" },
    text: {
      uk: "Підключаємо CRM, оплати, доставку, календар чи AI. Перевіряємо на реальних сценаріях і помилках.",
      en: "We connect your CRM, payments, shipping, calendar or AI, then test real scenarios and edge cases.",
    },
  },
  {
    title: { uk: "Запуск і підтримка", en: "Launch and support" },
    text: {
      uk: "Розгортаємо на сервері, налаштовуємо моніторинг і передаємо доступи. Далі доробляємо за потреби.",
      en: "We deploy to a server, set up monitoring and hand over access. After that we extend it as needed.",
    },
  },
];

const RESULTS: { title: T; text: T }[] = [
  { title: { uk: "Бот і код у вас", en: "You own bot and code" }, text: { uk: "бот створений на ваш акаунт, код у вашому репозиторії", en: "the bot is on your account, the code in your repo" } },
  { title: { uk: "Тексти без програміста", en: "Edit copy yourself" }, text: { uk: "відповіді й ціни можна правити в Google Sheets чи адмінці", en: "answers and prices editable in Google Sheets or an admin" } },
  { title: { uk: "Людина поруч", en: "Human in the loop" }, text: { uk: "складні питання йдуть менеджеру з історією чату", en: "tricky questions go to a manager with the chat history" } },
  { title: { uk: "Видно цифри", en: "Visible numbers" }, text: { uk: "скільки людей прийшло, дійшло до заявки й оплатило", en: "how many came in, left a request and paid" } },
  { title: { uk: "Стабільна робота", en: "Reliable uptime" }, text: { uk: "сервер, моніторинг і сповіщення про збої", en: "server, monitoring and failure alerts" } },
  { title: { uk: "Росте разом з вами", en: "Grows with you" }, text: { uk: "нові сценарії, Instagram чи Viber додаються до того ж бота", en: "new flows, Instagram or Viber plug into the same bot" } },
];

const TOOLS: { title: T; list: T; logos: { filename: string; alt: string }[] }[] = [
  {
    title: { uk: "Telegram і код", en: "Telegram and code" },
    list: {
      uk: "Telegram Bot API, міні-застосунки (Web Apps), Python (aiogram) і Node.js, Supabase чи PostgreSQL для даних.",
      en: "Telegram Bot API, Mini Apps, Python (aiogram) and Node.js, Supabase or PostgreSQL for data.",
    },
    logos: [
      logo("512x512/7bcf04b90b/telegram_app-logo.webp", "Telegram logo"),
      logo("519x154/34bdc0b722/python_logo.svg", "Python logo"),
      logo("150x150/d34a92bbd4/js_logo.svg", "JavaScript logo"),
      logo("1580x305/aa02828198/supabase_logotype.png", "Supabase logo"),
    ],
  },
  {
    title: { uk: "Інтеграції", en: "Integrations" },
    list: {
      uk: "CRM, Shopify, WooCommerce, Google Sheets і Calendar, Нова пошта, Monobank, LiqPay, WayForPay; Make, Zapier і n8n для швидких зв'язок.",
      en: "CRM, Shopify, WooCommerce, Google Sheets and Calendar, carriers and payment providers; Make, Zapier and n8n for quick links.",
    },
    logos: [
      logo("3371x1024/66338251a2/make-logo.png", "Make logo"),
      logo("1619x439/1e5b3e9f82/zapier-logo.png", "Zapier logo"),
      logo("2560x1024/7f5e82b718/n8n-logo.png", "n8n logo"),
    ],
  },
  {
    title: { uk: "AI-моделі", en: "AI models" },
    list: {
      uk: "Claude, ChatGPT і Gemini, коли бот має розуміти довільні питання, голосові чи документи.",
      en: "Claude, ChatGPT and Gemini when the bot needs to understand free-form questions, voice notes or documents.",
    },
    logos: [
      local("claude.svg", "Claude logo"),
      logo("1180x320/f23ca2dea4/openai-logo.webp", "OpenAI logo"),
      local("googlegemini.svg", "Gemini logo"),
    ],
  },
];

export const TG_FAQ: { q: T; a: T }[] = [
  {
    q: { uk: "Скільки коштує розробка Telegram-бота?", en: "How much does a Telegram bot cost?" },
    a: {
      uk: "Від $350. Ціна залежить від кількості сценаріїв та інтеграцій: бот із кнопками й формою заявки коштує значно менше, ніж бот з оплатою, CRM і AI. Порахувати орієнтовно можна в нашому калькуляторі вартості чат-бота, точний кошторис даємо після брифу.",
      en: "From $350. It depends on the number of flows and integrations: a bot with buttons and a request form costs far less than one with payments, CRM and AI. Our chatbot cost calculator gives a rough figure; we give an exact estimate after the brief.",
    },
  },
  {
    q: { uk: "Скільки часу займає розробка?", en: "How long does it take?" },
    a: {
      uk: "Залежить від сценаріїв та інтеграцій. Спершу запускаємо прототип, щоб ви тестували бота якомога раніше, а терміни повної версії фіксуємо в кошторисі.",
      en: "It depends on flows and integrations. We launch a prototype first so you can test early, and fix the full-version timeline in the estimate.",
    },
  },
  {
    q: { uk: "Чи можна приймати оплату просто в боті?", en: "Can the bot take payments?" },
    a: {
      uk: "Так. Через вбудовані платежі Telegram або посилання на оплату Monobank, LiqPay чи WayForPay. Після оплати бот підтверджує замовлення й передає його в CRM чи магазин.",
      en: "Yes, through Telegram's built-in payments or a payment link from your provider. After payment the bot confirms the order and passes it to your CRM or store.",
    },
  },
  {
    q: { uk: "Звичайний бот чи бот з AI?", en: "A regular bot or an AI bot?" },
    a: {
      uk: "Якщо сценарій передбачуваний (заявка, запис, статус), вистачить кнопок: це дешевше й надійніше. AI додаємо, коли клієнти пишуть довільно чи надсилають голосові, і відповідати треба з бази знань.",
      en: "If the flow is predictable (request, booking, status), buttons are enough and cheaper and more reliable. We add AI when customers write freely or send voice notes and answers must come from a knowledge base.",
    },
  },
  {
    q: { uk: "Де працює бот і хто платить за сервер?", en: "Where does the bot run and who pays for hosting?" },
    a: {
      uk: "На вашому сервері або в хмарі на ваш акаунт, тож бот не залежить від нас. Хостинг простого бота коштує недорого, вартість називаємо наперед.",
      en: "On your server or a cloud account in your name, so the bot doesn't depend on us. Hosting a simple bot is inexpensive and we state the cost up front.",
    },
  },
  {
    q: { uk: "Чи зможу я сам змінювати тексти й ціни?", en: "Can I change texts and prices myself?" },
    a: {
      uk: "Так. Тексти, ціни й товари зручно тримати в Google Sheets чи простій адмінці, бот підтягує зміни сам.",
      en: "Yes. Texts, prices and products can live in Google Sheets or a simple admin, and the bot picks up changes on its own.",
    },
  },
];

const RELATED_PROJECTS = ["projects/ebay-product-monitoring-system-with-telegram-alerts-and-interactive-dashboard"];
export const tgRelatedProjectSlugs = () => RELATED_PROJECTS;

export function tgServiceMeta(locale: string) {
  const l: L = locale === "en" ? "en" : "uk";
  return { title: C.metaTitle[l], description: C.metaDescription[l], name: C.title[l] };
}

export function tgServiceStory(locale: string, projects: any[] = []) {
  const l: L = locale === "en" ? "en" : "uk";
  uid = 0;
  const p = pre(l);
  const introDoc = {
    type: "doc",
    content: [
      { type: "paragraph", content: [text(INTRO.text[l])] },
      {
        type: "paragraph",
        content:
          l === "en"
            ? [text("Want a rough price first? Try the "), link("chatbot cost calculator", `${p}/blog/kalkuliator-vartosti-chat-bota`), text(". Need a bot for Instagram or a website too? See "), link("AI automation and chatbots", `${p}/services/ai-automation`), text(".")]
            : [text("Хочете спершу орієнтовну ціну? Скористайтеся "), link("калькулятором вартості чат-бота", `${p}/blog/kalkuliator-vartosti-chat-bota`), text(". Потрібен бот ще й для Instagram чи сайту? Дивіться "), link("AI-автоматизацію та чат-ботів", `${p}/services/ai-automation`), text(".")],
      },
    ],
  };
  const body: any[] = [
    { _uid: id("h"), component: "project_headline", headline: INTRO.headline[l], text: introDoc },
    {
      _uid: id("d"),
      component: "service_details",
      title: l === "en" ? "Telegram bots we build" : "Які Telegram-боти робимо",
      service_details_cards: TYPES.map((u) => ({ _uid: id("dc"), component: "service_details_card", title: u.title[l], description: doc(u.text[l]) })),
    },
    {
      _uid: id("n"),
      component: "service_need",
      media: "",
      title: l === "en" ? "How we build a bot" : "Як ми створюємо бота",
      cards: STEPS.map((s) => ({ _uid: id("nc"), component: "service_need_card", title: s.title[l], description: doc(s.text[l]) })),
    },
    {
      _uid: id("r"),
      component: "project_results",
      title: l === "en" ? "What you get" : "Що ви отримуєте",
      project_results_cards: RESULTS.map((r) => ({ _uid: id("rc"), component: "project_results_card", title: r.title[l], text: r.text[l] })),
    },
    {
      _uid: id("i"),
      component: "service_instruments",
      title: l === "en" ? "Stack and integrations" : "Технології та інтеграції",
      cards: TOOLS.map((t) => ({ _uid: id("ic"), component: "service_instruments_card", title: t.title[l], instruments_list: doc(t.list[l]), instruments_logos: t.logos })),
    },
    {
      _uid: id("f"),
      component: "service_faq",
      title: l === "en" ? "FAQ: Telegram bot development" : "Питання про розробку Telegram-ботів",
      items: TG_FAQ.map((f) => ({ _uid: id("fi"), component: "faq_item", question: f.q[l], answer: f.a[l] })),
    },
  ];
  if (projects.length) {
    body.push({
      _uid: id("p"),
      component: "projects_grid",
      title: l === "en" ? "Case study" : "Кейс",
      button_txt: l === "en" ? "View Case" : "Переглянути кейс",
      button2_txt: l === "en" ? "View Site" : "Переглянути сайт",
      projects_list: projects,
    });
  }
  return {
    name: C.title[l],
    id: 0,
    uuid: "local-telegram-bots",
    slug: TG_SLUG,
    full_slug: `${l === "en" ? "en/" : ""}services/${TG_SLUG}`,
    lang: l === "en" ? "en" : "default",
    content: {
      _uid: "local-telegram-bots",
      component: "service",
      title: C.title[l],
      subtitle: C.subtitle[l],
      meta_title: C.metaTitle[l],
      meta_description: C.metaDescription[l],
      description: doc(C.card[l]),
      pins: ["telegram", "python", "nodedotjs", "claude", "novaposhta"],
      parent: { name: l === "en" ? "Chatbots & AI agents" : "Чат-боти та AI-агенти", href: `${p}/services/ai-automation` },
      body,
    },
  };
}
