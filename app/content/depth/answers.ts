import type { B } from "./types";

/**
 * Direct answers to queries a page already ranks for (positions 5–30 in Search Console, Dec 2026):
 * an H2 with the query, 2–3 sentences that make sense on their own, then a table with specifics.
 * Placed after the first block of the page. **bold** and [links](/path) work in the text.
 */
export type Answer = { title: B; text: B[]; head?: B[]; rows?: B[][] };

export const ANSWERS: Record<string, Answer> = {
  "chatbots-developing": {
    title: ["Чат-боти: ціна й терміни за типами", "Chatbot prices and timelines by type"],
    text: [["Ціни нижче починаються від невеликого обсягу з одним каналом. Свій варіант можна прикинути в [калькуляторі вартості чат-бота](/blog/kalkuliator-vartosti-chat-bota).", "Prices below start from a small scope with one channel. You can estimate your own case in the [chatbot cost calculator](/en/blog/chatbot-cost-calculator)."]],
    head: [["Тип бота", "Bot type"], ["Ціна від", "Price from"], ["Що вміє", "What it does"]],
    rows: [
      [["Telegram-бот", "Telegram bot"], ["$350", "$350"], ["заявки, запис, сповіщення, оплата", "requests, bookings, alerts, payments"]],
      [["Чат-бот для Instagram", "Instagram chatbot"], ["$600", "$600"], ["Direct, коментарі, підбір товару", "Direct, comments, product suggestions"]],
      [["Чат-бот для сайту", "Website chatbot"], ["$600", "$600"], ["відповіді з бази знань і збір заявок", "knowledge base answers and lead capture"]],
      [["AI-бот підтримки", "AI support bot"], ["$700", "$700"], ["статуси, повернення, чернетки операторам", "statuses, returns, drafts for agents"]],
      [["AI-агент для продажів", "AI sales agent"], ["$900", "$900"], ["кваліфікація, угода в CRM, запис на дзвінок", "qualification, CRM deals, call booking"]],
    ],
  },
  "website-chatbot": {
    title: ["Онлайн-консультант на сайт: людина, віджет чи AI-бот", "Live chat for your website: a person, a widget or an AI bot"],
    text: [["Онлайн-консультант на сайт це вікно чату, де відвідувач отримує відповідь, не йдучи зі сторінки. Відповідати може менеджер через готовий віджет або AI-бот, який знає ваші ціни й працює цілодобово. Якщо потрібен лише живий чат, поставте його самі за вечір: ми порівняли сервіси в статті про [онлайн-чат для сайту](/blog/onlain-chat-dlia-saitu).", "Live chat is a window where a visitor gets an answer without leaving the page. A manager can reply through a ready-made widget, or an AI bot that knows your prices can do it around the clock. If you only need a plain chat, install it yourself in an evening: we compare the services in our article on [website live chat](/en/blog/website-live-chat-widget)."]],
    head: [["Варіант", "Option"], ["Хто відповідає", "Who replies"], ["Коли обрати", "When to choose it"]],
    rows: [
      [["Готовий віджет", "Ready-made widget"], ["менеджер у робочий час", "a manager in working hours"], ["звернень небагато, бюджету немає", "few requests and no budget"]],
      [["Бот із кнопками", "Button bot"], ["сценарій", "a script"], ["питання типові, треба зібрати контакт", "questions are standard and you need contacts"]],
      [["AI-консультант", "AI assistant"], ["AI з вашої бази знань, складне йде людині", "AI from your knowledge base, with a person for hard cases"], ["питають своїми словами й у неробочий час", "people ask in their own words and after hours"]],
    ],
  },
  "seo-promotion": {
    title: ["Просування сайту: ціна за типами", "SEO prices by type of website"],
    text: [["SEO-просування сайту послуг коштує від $300 на місяць, інтернет-магазину від $400, а разове технічне виправлення від $200. Перші зміни видно за 4–8 тижнів, стабільний трафік за три-шість місяців. Як не переплатити, пояснили в статті [скільки коштує просування сайту](/blog/skilky-koshtuie-seo-prosuvannia).", "SEO for a service website costs from $300 a month, for an online store from $400, and a one-off technical fix from $200. First changes show in 4–8 weeks, steady traffic in three to six months. We explain how not to overpay in [how much SEO costs](/en/blog/seo-cost)."]],
    head: [["Що потрібно", "What you need"], ["Ціна від", "Price from"], ["Що входить", "What's included"]],
    rows: [
      [["Сайт послуг", "Service website"], ["$300 на місяць", "$300 a month"], ["семантика, нові сторінки, технічні правки, звіт", "keywords, new pages, technical fixes, a report"]],
      [["Інтернет-магазин", "Online store"], ["$400 на місяць", "$400 a month"], ["категорії, фільтри, картки, Merchant Center", "categories, filters, product pages, Merchant Center"]],
      [["Технічне SEO", "Technical SEO"], ["$200 разово", "$200 one-off"], ["індексація, швидкість, розмітка, редиректи", "indexing, speed, markup, redirects"]],
    ],
  },
  "website-development-lviv": {
    title: ["Розробка веб-сайтів у Львові: ціни й терміни", "Website development in Lviv: prices and timelines"],
    text: [["Сайт у Львові коштує від $245 за візитку, від $300 за лендінг і від $1 000 за корпоративний сайт. Лендінг готовий за 1–3 тижні, корпоративний сайт за 1–2 місяці. Ціна не залежить від міста, а от місцевий пошук і Google Карти ми налаштовуємо одразу.", "A website in Lviv costs from $245 for a business card site, from $300 for a landing page and from $1,000 for a corporate site. A landing page takes 1–3 weeks, a corporate site 1–2 months. The price doesn't depend on the city, but we set up local search and Google Maps from the start."]],
    head: [["Тип сайту", "Website type"], ["Ціна від", "Price from"], ["Термін", "Timeline"]],
    rows: [
      [["Лендінг", "Landing page"], ["$300", "$300"], ["1–3 тижні", "1–3 weeks"]],
      [["Корпоративний сайт", "Corporate website"], ["$1 000", "$1,000"], ["1–2 місяці", "1–2 months"]],
      [["Інтернет-магазин", "Online store"], ["$1 400", "$1,400"], ["1–3 місяці", "1–3 months"]],
    ],
  },
  "landing-page": {
    title: ["Що таке лендінг і скільки коштує під ключ", "What a landing page is and what it costs"],
    text: [["Лендінг це одна сторінка з однією метою: щоб людина залишила заявку, купила чи записалася. Лендінг під ключ коштує від $300 і займає 1–3 тижні. Для реклами він працює краще за головну сторінку, бо відповідає саме на те, на що людина натиснула.", "A landing page is a single page with a single goal: a request, a purchase or a booking. A turnkey landing page costs from $300 and takes 1–3 weeks. It works better for ads than a home page because it answers exactly what the person clicked on."]],
    head: [["Блок", "Section"], ["Навіщо", "Why"], ["Типова помилка", "Common mistake"]],
    rows: [
      [["Перший екран", "First screen"], ["пояснити пропозицію за п'ять секунд", "explain the offer in five seconds"], ["гасло без суті", "a slogan with no substance"]],
      [["Докази", "Proof"], ["зняти недовіру", "remove doubt"], ["відгуки без імен", "reviews with no names"]],
      [["Форма", "Form"], ["отримати контакт", "get the contact"], ["вісім полів замість двох", "eight fields instead of two"]],
    ],
  },
  "ux-audit": {
    title: ["Usability-аудит сайту: що перевіряємо", "Usability audit: what we check"],
    text: [["Usability-аудит (або UX-аудит) показує, де саме люди губляться на сайті й чому не залишають заявку. Коштує від $150, а в результаті ви отримуєте список проблем із черговістю виправлень. Починаємо з даних і записів сесій, а не зі смаку.", "A usability audit, also called a UX audit, shows where people get lost on your site and why they don't leave a request. It costs from $150, and you get a list of issues with an order of fixes. We start from data and session recordings, not from taste."]],
    head: [["Що перевіряємо", "What we check"], ["На що дивимося", "What we look at"], ["Приклад проблеми", "Example issue"]],
    rows: [
      [["Перший екран", "First screen"], ["чи зрозуміло, що ви продаєте", "whether it's clear what you sell"], ["ціни немає, доводиться шукати", "no prices, people have to search"]],
      [["Шлях до заявки", "Path to a request"], ["кількість кроків і полів", "number of steps and fields"], ["кнопка схована нижче третього екрана", "the button hides below the third screen"]],
      [["Телефон", "Mobile"], ["розмір кнопок, швидкість, форми", "button size, speed, forms"], ["чат закриває кнопку «Купити»", "a chat covers the Buy button"]],
    ],
  },
  "shopify-migration": {
    title: ["Перенесення магазину на Shopify: що переїжджає й скільки коштує", "Shopify migration service: what moves and what it costs"],
    text: [["Міграція на Shopify коштує від $1 000 і включає товари, клієнтів, замовлення, сторінки та 301-редиректи зі старих адрес. Старий магазин приймає замовлення до самого перемикання. Позиції в Google зберігаються, якщо кожна стара адреса веде на свою нову.", "Our Shopify migration service starts from $1,000 and covers products, customers, orders, pages and 301 redirects from the old URLs. Your old store takes orders until the switch. Rankings survive replatforming when every old URL points to its new one."]],
    head: [["Дані", "Data"], ["Чи переноситься", "Does it move"], ["На що зважати", "What to watch"]],
    rows: [
      [["Товари й варіанти", "Products and variants"], ["так", "yes"], ["характеристики стають метаполями", "specifications become metafields"]],
      [["Клієнти й замовлення", "Customers and orders"], ["так", "yes"], ["паролі клієнти створюють заново", "customers set new passwords"]],
      [["Адреси сторінок", "Page URLs"], ["через редиректи", "through redirects"], ["структура URL у Shopify фіксована", "Shopify's URL structure is fixed"]],
    ],
  },
  "telegram-bots": {
    title: ["Розробник Telegram-ботів: ціна й терміни", "Telegram bot developer: price and timelines"],
    text: [["Telegram-бот під ключ коштує від $350. Простий бот із меню й заявками готовий за 1–2 тижні, бот з оплатою та CRM за 3–6 тижнів. Код, сервер і акаунт у BotFather належать вам. Якщо потрібні ще Instagram чи сайт, дивіться [розробку чат-ботів](/services/chatbots-developing) для кількох каналів.", "A turnkey Telegram bot costs from $350. A simple bot with a menu and requests is ready in 1–2 weeks, one with payments and a CRM in 3–6 weeks. You own the code, server and BotFather account. If you also need Instagram or your website, see [chatbot development](/en/services/chatbots-developing) for several channels."]],
  },
  "ai-automation": {
    title: ["З чого почати AI-автоматизацію", "Where to start with AI automation"],
    text: [["AI-автоматизація бере на себе роботу, де треба прочитати текст і зрозуміти його: листи, заявки, документи, питання клієнтів. Сценарій коштує від $250, а почати варто з одного процесу. Якщо головне для вас відповіді клієнтам у месенджерах, вам потрібна [розробка чат-бота](/services/chatbots-developing).", "AI automation takes over work that needs reading and understanding text: emails, requests, documents, customer questions. A scenario costs from $250, and it's best to start with one process. If your main goal is answering customers in messengers, you need [chatbot development](/en/services/chatbots-developing)."]],
  },
};
