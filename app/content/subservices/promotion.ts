/**
 * SEO promotion, local SEO, CRM for stores and internet marketing.
 * Queries: Google Ads Keyword Planner, UA, Dec 2026 ("seo просування" 100–1k, "просування сайту" 100–1k,
 * "розкрутка сайту" 100–1k, "пошукове просування" 100–1k, top bid up to 1 460 UAH; "просування сайтів київ" 100–1k;
 * "просування сайтів у львові" 10–100; "crm для інтернет магазину" 100–1k, bid 396 UAH; "інтернет маркетинг",
 * "агентство інтернет маркетингу", "рекламна агенція" 100–1k).
 */
import { c, lc, p, q, s, type Card, type Sub } from "./types";

const SEO_TOOLS = s("Аналітика й дані", "Analytics and data", "Search Console, GA4, Google Tag Manager, Ahrefs для конкурентів і посилань, Hotjar для поведінки.",
  "Search Console, GA4, Google Tag Manager, Ahrefs for competitors and links, Hotjar for behaviour.", ["gsc", "ga4", "gtm", "ahrefs", "hotjar"]);
const SEO_PLATFORMS = s("Платформи", "Platforms", "Працюємо з сайтами на WordPress, Webflow, Shopify, WooCommerce і Next.js: зміни вносимо самі, без окремого програміста.",
  "We work with WordPress, Webflow, Shopify, WooCommerce and Next.js sites and make the changes ourselves, with no separate developer.",
  ["wordpress", "webflow", "shopify", "woocommerce", "nextjs"]);
const SEO_REPORT = s("Звіти", "Reporting", "Щомісячний звіт у Google Sheets: позиції, кліки з пошуку, заявки й що зроблено за місяць.",
  "A monthly Google Sheets report: rankings, search clicks, leads and what was done that month.", ["sheets", "gsc", "ga4"]);

const SEO_COST = q("Скільки коштує SEO-просування сайту?", "Від $300 на місяць для невеликого сайту послуг. Ціна залежить від кількості сторінок, конкуренції в ніші й того, скільки контенту потрібно написати. Перший місяць зазвичай іде на аудит, технічні виправлення й структуру, тому точну суму називаємо після аудиту.",
  "How much does SEO cost?", "From $300 a month for a small service website. The price depends on the number of pages, competition in the niche and how much content needs writing. The first month usually goes on the audit, technical fixes and structure, so we name the exact figure after the audit.");
const SEO_TIME = q("Коли будуть результати?", "Перші зміни в Search Console видно через 4–8 тижнів після технічних виправлень. Стабільне зростання трафіку з комерційних запитів зазвичай займає від трьох до шести місяців. Хто обіцяє топ-1 за тиждень, той або продає рекламу, або ризикує вашим сайтом.",
  "When will we see results?", "The first changes show up in Search Console 4–8 weeks after technical fixes. Steady growth in commercial traffic usually takes three to six months. Anyone promising first place in a week is either selling ads or risking your site.");
const SEO_GUARANTEE = q("Чи гарантуєте ви топ-10?", "Ні, і чесні підрядники цього не роблять: Google не продає місця в органічній видачі. Ми фіксуємо зрозумілі цілі (сторінки під конкретні запити, технічний стан, зростання кліків і заявок) і щомісяця звітуємо, як вони виконуються.",
  "Do you guarantee a top-10 position?", "No, and honest contractors don't: Google doesn't sell organic positions. We set clear goals (pages for specific queries, technical health, growth in clicks and leads) and report on them every month.");
const SEO_LINKS = q("Чи купуєте ви посилання?", "Масово ні: куплені посилання з бірж частіше шкодять, ніж допомагають. Ми працюємо з тематичними каталогами, партнерами, публікаціями й кейсами, а основну вагу даємо структурі й контенту сайту.",
  "Do you buy links?", "Not in bulk: links bought on exchanges hurt more often than they help. We work with niche directories, partners, publications and case studies, and put most of the weight on site structure and content.");

const ADS_BUDGET = q("Який рекламний бюджет потрібен на старт?", "Залежить від ніші й конкуренції. Після аудиту рахуємо мінімальний тестовий бюджет на 3–4 тижні й очікувану ціну заявки, щоб ви розуміли, на що йдуть гроші.",
  "What ad budget do we need to start?", "It depends on the niche and competition. After the audit we calculate a minimum 3–4 week test budget and the expected cost per lead so you know where the money goes.");

const SEO_USES: Card[] = [
  c("Аудит і стратегія", "Перевіряємо індексацію, швидкість, структуру й конкурентів у топі, щоб зрозуміти, що саме заважає сайту рости.",
    "Audit and strategy", "We check indexing, speed, structure and the competitors in the top results to see what is holding the site back."),
  c("Семантичне ядро", "Збираємо реальні запити клієнтів у Keyword Planner і Search Console та розподіляємо їх по сторінках.",
    "Keyword research", "We collect real customer queries from Keyword Planner and Search Console and map them to pages."),
  c("Технічне SEO", "Виправляємо індексацію, дублікати, canonical, sitemap, Core Web Vitals і розмітку schema.org прямо в коді.",
    "Technical SEO", "We fix indexing, duplicates, canonicals, sitemaps, Core Web Vitals and schema.org markup directly in the code."),
  c("Нові сторінки під попит", "Створюємо сторінки послуг, міст і галузей, яких бракує сайту, з правильними title, H1 і FAQ.",
    "New pages for demand", "We create the service, city and industry pages the site is missing, with proper titles, H1s and FAQs."),
  c("Контент і блог", "Пишемо статті під інформаційні запити й зв'язуємо їх посиланнями зі сторінками послуг.",
    "Content and blog", "We write articles for informational queries and link them to the service pages."),
  c("Посилання й згадки", "Каталоги, профіль у Google Картах, партнерські й медійні згадки без спамних бірж.",
    "Links and mentions", "Directories, the Google Maps profile, partner and media mentions, without spammy link exchanges."),
];

const SEO_RESULTS: Card[] = [
  c("Семантика", "реальні запити з частотою", "Keywords", "real queries with volumes"),
  c("Технічний стан", "індексація й Core Web Vitals", "Technical health", "indexing and Core Web Vitals"),
  c("Нові сторінки", "під запити, яких не було", "New pages", "for queries you didn't cover"),
  c("Розмітка", "Service, FAQ, Article, Breadcrumbs", "Markup", "Service, FAQ, Article, Breadcrumbs"),
  c("Заявки з пошуку", "відстеження в GA4", "Leads from search", "tracked in GA4"),
  c("Щомісячний звіт", "позиції, кліки й зроблене", "Monthly report", "rankings, clicks and work done"),
];

const SEO_STEPS: Card[] = [
  c("Аудит", "Технічний стан, конкуренти, поточні запити в Search Console.", "Audit", "Technical health, competitors, current queries in Search Console."),
  c("Семантика й структура", "Кластери запитів і план сторінок: що оновити, а що створити.", "Keywords and structure", "Query clusters and a page plan: what to update and what to create."),
  c("Технічні виправлення", "Вносимо зміни в шаблони, налаштування й код.", "Technical fixes", "We change templates, settings and code."),
  c("Контент", "Нові сторінки й статті, оновлення title, описів і FAQ.", "Content", "New pages and articles, updated titles, descriptions and FAQs."),
  c("Звіт і наступний місяць", "Дивимося, що спрацювало, і плануємо далі.", "Report and next month", "We look at what worked and plan ahead."),
];

const localSeo = (slug: string, cityUk: string, cityIn: string, cityFrom: string, cityEn: string): Sub => ({
  slug,
  parent: "company-websites",
  h1: p(`Просування сайтів ${cityIn}`, `SEO Services in ${cityEn}`),
  metaTitle: p(`Просування сайтів ${cityIn}: SEO для бізнесу | Webrarium`, `SEO Services in ${cityEn} for Local Business | Webrarium`),
  metaDescription: p(
    `SEO-просування сайтів для бізнесу ${cityFrom}: технічне SEO, сторінки під локальні запити, Google Карти й розмітка LocalBusiness. Від $300 на місяць.`,
    `SEO for ${cityEn} businesses: technical SEO, pages for local queries, Google Maps and LocalBusiness markup. From $300 a month.`
  ),
  subtitle: p(
    `Допомагаємо компаніям ${cityFrom} з'являтися в Google, коли клієнти шукають послугу у своєму місті. Технічне SEO, сторінки під локальні запити й профіль у Google Картах.`,
    `We help ${cityEn} companies show up in Google when customers search nearby: technical SEO, pages for local queries and a Google Maps profile.`
  ),
  card: p(`SEO для бізнесу ${cityFrom}: локальні запити й Google Карти.`, `SEO for ${cityEn} businesses: local queries and Google Maps.`),
  intro: {
    headline: p(`Клієнти шукають «${cityUk}» у запиті`, `Customers add "${cityEn}" to their search`),
    text: [
      p(`Запити з назвою міста майже завжди комерційні: людина вже готова замовити, лишилося вибрати, у кого. Щоб потрапити в цю видачу, сайту потрібні окремі сторінки під послуги ${cityIn}, адреса й графік у розмітці та заповнений профіль компанії в Google.`,
        `Queries with a city name are almost always commercial: the person is ready to order and just choosing who from. To appear there, a site needs dedicated service pages for ${cityEn}, address and hours in its markup and a complete Google Business Profile.`),
      p("Ми не лише радимо, а й робимо: самі створюємо сторінки, виправляємо технічні помилки й налаштовуємо відстеження заявок, щоб ви бачили, скільки клієнтів приходить з пошуку.",
        "We don't just advise, we do the work: we create the pages, fix technical issues and set up lead tracking so you can see how many customers come from search."),
    ],
  },
  usesTitle: p("Що входить у локальне просування", "What local SEO includes"),
  uses: [
    c("Сторінки під місто", `Окремі сторінки послуг із запитами «${cityUk}», районами й відповідями на часті питання.`,
      "City pages", `Dedicated service pages for ${cityEn} queries, districts and common questions.`),
    c("Google Карти", "Профіль компанії, категорії, послуги з цінами, фото й робота з відгуками.",
      "Google Maps", "Business Profile, categories, services with prices, photos and reviews."),
    c("Розмітка LocalBusiness", "Адреса, телефон, графік і зона обслуговування в schema.org.",
      "LocalBusiness markup", "Address, phone, hours and service area in schema.org."),
    c("Технічне SEO", "Індексація, швидкість на мобільному, дублікати й sitemap.",
      "Technical SEO", "Indexing, mobile speed, duplicates and sitemaps."),
    c("Локальні каталоги", "Згадки компанії в довідниках і на картах з однаковою адресою й телефоном.",
      "Local directories", "Company listings in directories and maps with a consistent address and phone."),
    c("Відстеження заявок", "Дзвінки, форми й месенджери в GA4, щоб рахувати клієнтів із пошуку.",
      "Lead tracking", "Calls, forms and messengers in GA4 to count customers from search."),
  ],
  stepsTitle: p("Як працюємо", "How we work"),
  steps: SEO_STEPS,
  extrasTitle: p("Що ще може знадобитися", "What else may help"),
  extras: [
    lc("Повне SEO-просування", "Семантика, контент і технічне SEO для всього сайту.", "Full SEO", "Keywords, content and technical SEO for the whole site.", "/services/seo-promotion"),
    lc("Аудит сайту", "Разовий аудит SEO, швидкості й UX з планом виправлень.", "Website audit", "A one-off audit of SEO, speed and UX with a fix plan.", "/services/website-audit"),
    lc("Google Ads", "Реклама в пошуку, поки органіка набирає обертів.", "Google Ads", "Search ads while organic traffic builds up.", "/services/google-ads"),
  ],
  results: SEO_RESULTS,
  stack: [SEO_TOOLS, SEO_PLATFORMS, SEO_REPORT],
  faq: [
    SEO_COST,
    q(`Чи потрібен офіс ${cityIn}, щоб бути в Google Картах?`, "Для відображення на карті з адресою потрібна реальна точка, куди приходять клієнти. Якщо ви працюєте на виїзді чи онлайн, профіль налаштовують як бізнес із зоною обслуговування без публічної адреси.",
      `Do we need an office in ${cityEn} to appear on Google Maps?`, "To show on the map with an address you need a real location customers visit. If you work on site or online, the profile is set up as a service-area business without a public address."),
    SEO_TIME,
    SEO_GUARANTEE,
  ],
  pins: ["googlesearchconsole", "googleanalytics", "googletagmanager", "wordpress", "webflow"],
  articles: ["shcho-take-seo-prosuvannia", "etapy-stvorennia-saitu", "vidstezhennia-zaiavok-ga4"],
});

export const PROMOTION_SUBS: Sub[] = [
  {
    slug: "seo-promotion",
    parent: "company-websites",
    h1: p("SEO-просування сайту", "SEO Services"),
    metaTitle: p("SEO-просування сайту в Google: ціна від $300/міс | Webrarium", "SEO Services: Search Engine Optimisation from $300/mo | Webrarium"),
    metaDescription: p(
      "Комплексне SEO-просування сайтів у Google: аудит, семантичне ядро, технічне SEO, нові сторінки й контент, розмітка schema.org і щомісячні звіти. Від $300 на місяць.",
      "Full SEO for websites in Google: audit, keyword research, technical SEO, new pages and content, schema.org markup and monthly reports. From $300 a month."
    ),
    subtitle: p(
      "Пошукове просування, яке робить розробник, а не лише маркетолог: збираємо реальні запити ваших клієнтів, створюємо під них сторінки, виправляємо технічні помилки в коді й показуємо, скільки заявок дає пошук.",
      "Search optimisation done by developers, not just marketers: we collect your customers' real queries, build pages for them, fix technical issues in the code and show how many leads search brings."
    ),
    card: p("Семантика, технічне SEO, нові сторінки й контент щомісяця.", "Keywords, technical SEO, new pages and content every month."),
    intro: {
      headline: p("Розкрутка сайту без чорних схем", "SEO without shortcuts"),
      text: [
        p("Більшість сайтів малого й середнього бізнесу не ростуть у Google з простих причин: немає сторінок під запити, які вводять клієнти, частина сторінок не індексується, а сайт повільно відкривається на телефоні. Масові посилання й «оптимізовані» тексти цього не виправлять.",
          "Most small and mid-sized business sites don't grow in Google for simple reasons: there are no pages for the queries customers type, some pages aren't indexed and the site is slow on mobile. Bulk links and keyword-stuffed copy won't fix that."),
        p("Ми починаємо з даних: Search Console, Keyword Planner і аналізу конкурентів у топі. Далі будуємо структуру під попит, пишемо корисні сторінки й вносимо технічні зміни самі, бо ми команда розробників. Так ми просуваємо й власний сайт webrarium.com.",
          "We start with data: Search Console, Keyword Planner and the competitors in the top results. Then we build the structure around demand, write useful pages and make the technical changes ourselves, because we're a development team. It's how we grow webrarium.com too."),
      ],
    },
    usesTitle: p("Що входить у SEO-просування", "What our SEO includes"),
    uses: SEO_USES,
    forTitle: p("Кому підходить", "Who it's for"),
    forWho: [
      c("Компанії послуг", "юристи, клініки, освіта, B2B", "Service companies", "law, clinics, education, B2B"),
      c("Інтернет-магазини", "категорії й картки товарів", "Online stores", "categories and product pages"),
      c("Локальний бізнес", "запити з назвою міста", "Local business", "queries with a city name"),
      c("Нові сайти", "правильна структура з першого дня", "New sites", "the right structure from day one"),
    ],
    stepsTitle: p("Як ми працюємо щомісяця", "How we work each month"),
    steps: SEO_STEPS,
    extrasTitle: p("Просування за містом і напрямом", "SEO by city and focus"),
    extras: [
      lc("Просування сайтів у Києві", "Локальне SEO й Google Карти для київського бізнесу.", "SEO in Kyiv", "Local SEO and Google Maps for Kyiv businesses.", "/services/seo-promotion-kyiv"),
      lc("Просування сайтів у Львові", "Локальні запити й профіль компанії для Львова.", "SEO in Lviv", "Local queries and Business Profile for Lviv.", "/services/seo-promotion-lviv"),
      lc("SEO для інтернет-магазину", "Структура категорій, фільтри й картки товарів.", "E-commerce SEO", "Category structure, filters and product pages.", "/services/ecommerce-seo"),
      lc("Технічне SEO і швидкість", "Разове виправлення індексації й Core Web Vitals.", "Technical SEO", "One-off fixes for indexing and Core Web Vitals.", "/services/technical-seo"),
      lc("Аудит сайту", "SEO, швидкість і UX з планом виправлень.", "Website audit", "SEO, speed and UX with a fix plan.", "/services/website-audit"),
      lc("Налаштування GA4", "Відстеження заявок, щоб рахувати клієнтів з пошуку.", "GA4 setup", "Lead tracking to count customers from search.", "/services/ga4-conversion-tracking"),
    ],
    results: SEO_RESULTS,
    stackTitle: p("Інструменти", "Tools"),
    stack: [SEO_TOOLS, SEO_PLATFORMS, SEO_REPORT],
    faq: [
      SEO_COST,
      SEO_TIME,
      q("Чим SEO-просування відрізняється від контекстної реклами?", "Реклама в Google Ads дає заявки з першого дня, але зупиняється, щойно ви перестаєте платити. SEO росте повільніше, проте трафік із пошуку не коштує за клік і накопичується. Найкраще працює поєднання: реклама на старті, органіка в довгу.",
        "How is SEO different from Google Ads?", "Google Ads brings leads from day one but stops as soon as you stop paying. SEO grows more slowly, but search traffic has no cost per click and keeps accumulating. A mix works best: ads at the start, organic for the long term."),
      SEO_GUARANTEE,
      SEO_LINKS,
      q("Чи можна просувати сайт на Tilda чи Wix?", "Можна, але можливості обмежені: не все в коді й розмітці доступне для змін. Якщо платформа заважає рости, пропонуємо перенести сайт на WordPress, Webflow чи Next.js зі збереженням позицій і редиректами.",
        "Can you do SEO for a Tilda or Wix site?", "Yes, but options are limited because not everything in the code and markup can be changed. If the platform holds growth back, we suggest moving to WordPress, Webflow or Next.js while keeping rankings and setting up redirects."),
      q("Що я отримую щомісяця?", "Звіт із позиціями, кліками й заявками з пошуку, список зроблених змін і план на наступний місяць. Усі дані у вашій Search Console та GA4, доступи залишаються у вас.",
        "What do I get each month?", "A report with rankings, clicks and leads from search, a list of changes made and the plan for next month. All data lives in your Search Console and GA4, and the access stays yours."),
    ],
    pins: ["googlesearchconsole", "googleanalytics", "googletagmanager", "wordpress", "webflow", "shopify"],
    articles: ["shcho-take-seo-prosuvannia", "mihratsiia-na-shopify-bez-vtraty-seo", "vidstezhennia-zaiavok-ga4"],
  },
  localSeo("seo-promotion-kyiv", "Київ", "у Києві", "з Києва", "Kyiv"),
  localSeo("seo-promotion-lviv", "Львів", "у Львові", "зі Львова", "Lviv"),
  {
    slug: "crm-for-online-store",
    parent: "business-automation",
    h1: p("CRM для інтернет-магазину", "CRM for Online Stores"),
    metaTitle: p("CRM для інтернет-магазину: вибір і впровадження | Webrarium", "CRM for Online Stores: Choice and Setup | Webrarium"),
    metaDescription: p(
      "Підбираємо й впроваджуємо CRM для інтернет-магазину: KeyCRM, SalesDrive, HubSpot чи Google Sheets. Замовлення з Shopify і WooCommerce, Нова пошта, оплати й сповіщення в Telegram.",
      "We choose and set up a CRM for your online store: KeyCRM, SalesDrive, HubSpot or Google Sheets. Orders from Shopify and WooCommerce, shipping, payments and Telegram alerts."
    ),
    subtitle: p(
      "Замовлення з сайту, Instagram і телефону потрапляють в одну систему, ТТН створюються автоматично, а менеджер бачить статус оплати й доставки без перемикання між вкладками.",
      "Orders from the site, Instagram and phone land in one system, shipments are created automatically and managers see payment and delivery status without switching tabs."
    ),
    card: p("Одна система для замовлень, доставки, оплат і клієнтів.", "One system for orders, delivery, payments and customers."),
    intro: {
      headline: p("Коли таблиці й месенджери вже не справляються", "When spreadsheets and messengers stop coping"),
      text: [
        p("Поки замовлень кілька на день, їх можна вести в Excel і Telegram. Щойно їх десятки, з'являються втрачені заявки, подвійні відправлення й клієнти, яким ніхто не передзвонив. CRM для магазину збирає все в одному місці й прибирає ручну роботу.",
          "With a few orders a day you can manage in Excel and Telegram. Once there are dozens, leads get lost, parcels get sent twice and customers never get a call back. A store CRM puts everything in one place and removes the manual work."),
        p("Ми не продаємо конкретну CRM. Спершу дивимося на ваші канали продажу, обсяг замовлень і команду, радимо систему й підключаємо її до магазину, служби доставки, еквайрингу та месенджерів. Для магазину «Тобі Можна» ми автоматизували замовлення й доставку так, що понад 1 000 ТТН на місяць створюються без ручного введення.",
          "We don't resell a particular CRM. First we look at your sales channels, order volume and team, recommend a system and connect it to the store, the carrier, payments and messengers. For the Tobi Mozhna store we automated orders and shipping so that more than 1,000 shipments a month are created with no manual entry."),
      ],
    },
    usesTitle: p("Що налаштовуємо", "What we set up"),
    uses: [
      c("Замовлення з усіх каналів", "Shopify, WooCommerce, Instagram, Rozetka чи Prom і дзвінки в одній воронці.",
        "Orders from every channel", "Shopify, WooCommerce, Instagram, marketplaces and calls in one pipeline."),
      c("Нова пошта й Укрпошта", "Автоматичне створення ТТН, відстеження статусу й повідомлення клієнту.",
        "Carrier integration", "Automatic shipment creation, status tracking and customer notifications."),
      c("Оплати", "Статуси Monobank, LiqPay чи WayForPay підтягуються в замовлення, накладений платіж контролюється.",
        "Payments", "Monobank, LiqPay or WayForPay statuses flow into orders, and cash-on-delivery is tracked."),
      c("Склад і залишки", "Синхронізація залишків між CRM і сайтом, щоб не продавати те, чого немає.",
        "Stock", "Stock synced between the CRM and the site so you don't sell what you don't have."),
      c("Сповіщення в Telegram", "Нове замовлення, повернення чи невикуп одразу видно менеджеру.",
        "Telegram alerts", "New orders, returns and unclaimed parcels show up for the manager instantly."),
      c("Звіти", "Продажі, середній чек, невикупи й ефективність менеджерів у Google Sheets.",
        "Reports", "Sales, average order value, unclaimed parcels and manager performance in Google Sheets."),
    ],
    forTitle: p("Яку CRM обрати", "Which CRM to choose"),
    forWho: [
      c("KeyCRM", "українська, з Новою поштою й маркетплейсами", "KeyCRM", "Ukrainian, with carriers and marketplaces"),
      c("SalesDrive", "для магазинів із великим потоком замовлень", "SalesDrive", "for stores with high order volume"),
      c("HubSpot", "коли важливі B2B-продажі й маркетинг", "HubSpot", "when B2B sales and marketing matter"),
      c("Google Sheets", "для старту без абонплати", "Google Sheets", "to start with no subscription"),
    ],
    stepsTitle: p("Як впроваджуємо", "How we implement it"),
    steps: [
      c("Аналіз процесу", "Описуємо шлях замовлення від заявки до доставки.", "Process review", "We map an order from request to delivery."),
      c("Вибір системи", "Порівнюємо 2–3 CRM під ваші канали й бюджет.", "System choice", "We compare 2–3 CRMs for your channels and budget."),
      c("Інтеграції", "Підключаємо магазин, доставку, оплати й месенджери.", "Integrations", "We connect the store, shipping, payments and messengers."),
      c("Перенесення даних", "Імпортуємо клієнтів і історію замовлень.", "Data migration", "We import customers and order history."),
      c("Навчання", "Показуємо команді, як працювати, і лишаємося на підтримці.", "Training", "We train the team and stay on for support."),
    ],
    extrasTitle: p("Пов'язані послуги", "Related services"),
    extras: [
      lc("Shopify і Нова пошта", "Автоматичне створення ТТН без CRM.", "Shopify shipping", "Automatic shipments without a CRM.", "/services/shopify-nova-poshta-automation"),
      lc("Інтеграція CRM", "CRM для сервісного бізнесу й B2B.", "CRM integration", "CRM for service businesses and B2B.", "/services/crm-integration"),
      lc("Звіти в Google Sheets", "Продажі й невикупи без ручного зведення.", "Google Sheets reports", "Sales and returns without manual reports.", "/services/google-sheets-reports"),
    ],
    results: [
      c("1 000+ ТТН на місяць", "без ручного введення", "1,000+ shipments a month", "with no manual entry"),
      c("Одна воронка", "сайт, Instagram і дзвінки", "One pipeline", "site, Instagram and calls"),
      c("Статуси оплат", "видно в замовленні", "Payment status", "visible in the order"),
      c("Невикупи", "під контролем", "Unclaimed parcels", "under control"),
      c("Залишки", "синхронізовані з сайтом", "Stock", "synced with the site"),
      c("Звіти", "щодня без Excel", "Reports", "daily, without Excel"),
    ],
    stack: [
      s("Магазин", "Store", "Shopify, WooCommerce і маркетплейси.", "Shopify, WooCommerce and marketplaces.", ["shopify", "woocommerce", "instagram"]),
      s("Доставка й оплати", "Shipping and payments", "Нова пошта, Monobank, LiqPay, Checkbox для чеків.", "Nova Poshta, Monobank, LiqPay, Checkbox for receipts.", ["novaposhta", "monobank", "liqpay", "checkbox"]),
      s("Зв'язки", "Glue", "Make, n8n і власний код там, де готових інтеграцій немає.", "Make, n8n and custom code where no ready integration exists.", ["make", "n8n", "node", "telegram", "sheets"]),
    ],
    faq: [
      q("Скільки коштує впровадження CRM для магазину?", "Від $500 за налаштування й інтеграції з магазином, доставкою та оплатами. Абонплату за саму CRM ви платите сервісу напряму, у KeyCRM чи SalesDrive вона залежить від кількості менеджерів і замовлень.",
        "How much does a store CRM setup cost?", "From $500 for setup and integrations with the store, shipping and payments. You pay the CRM subscription directly to the vendor; for KeyCRM or SalesDrive it depends on the number of users and orders."),
      q("Яка CRM найкраща для інтернет-магазину в Україні?", "Для більшості магазинів, що працюють з Новою поштою й маркетплейсами, зручні українські KeyCRM або SalesDrive. Якщо важливі B2B-угоди й email-маркетинг, підійде HubSpot. Для старту часто вистачає Google Sheets з автоматизацією.",
        "Which CRM is best for an online store in Ukraine?", "For most stores working with Nova Poshta and marketplaces, the Ukrainian KeyCRM or SalesDrive fit well. If B2B deals and email marketing matter, HubSpot works. Google Sheets with automation is often enough to start."),
      q("Чи потрібна CRM, якщо магазин на Shopify?", "Shopify сам зберігає замовлення, але не вміє працювати з дзвінками, Instagram і невикупами в українських реаліях. Якщо замовлень небагато, вистачить автоматизації ТТН і сповіщень. Коли каналів і менеджерів стає більше, CRM окупається.",
        "Do we need a CRM if the store runs on Shopify?", "Shopify stores orders, but doesn't handle calls, Instagram and unclaimed parcels the way Ukrainian stores need. With few orders, shipment automation and alerts are enough. As channels and managers grow, a CRM pays off."),
      q("Чи можна перенести дані зі старої CRM?", "Так. Експортуємо клієнтів, замовлення й товари, чистимо дублікати й імпортуємо в нову систему, а на час переходу налаштовуємо паралельну роботу.",
        "Can you migrate data from our old CRM?", "Yes. We export customers, orders and products, clean duplicates, import them into the new system and run both in parallel during the switch."),
    ],
    pins: ["shopify", "woocommerce", "novaposhta", "monobank", "telegram", "make"],
    articles: ["shcho-take-crm-systema", "chomu-vidmovytysia-vid-bitrix24", "shopify-nova-poshta-monobank-avtomatyzatsiia"],
  },
  {
    slug: "internet-marketing",
    parent: "digital-advertising",
    h1: p("Комплексний інтернет-маркетинг", "Digital Marketing Services"),
    metaTitle: p("Інтернет-маркетинг для бізнесу: реклама, SEO, аналітика | Webrarium", "Digital Marketing for Business: Ads, SEO, Analytics | Webrarium"),
    metaDescription: p(
      "Агентство інтернет-маркетингу Webrarium: контекстна й таргетована реклама, SEO-просування, аналітика GA4 і автоматизація заявок в одній команді. Звіти про ціну клієнта.",
      "Webrarium digital marketing agency: Google and Meta ads, SEO, GA4 analytics and lead automation in one team. Reports on cost per customer."
    ),
    subtitle: p(
      "Реклама, SEO, сайт і аналітика в одних руках: ми бачимо весь шлях клієнта від кліку до оплати й вкладаємо бюджет туди, де заявка коштує найменше.",
      "Ads, SEO, the site and analytics in one pair of hands: we see the whole customer journey from click to payment and put budget where a lead costs least."
    ),
    card: p("Реклама, SEO й аналітика однією командою.", "Ads, SEO and analytics from one team."),
    intro: {
      headline: p("Маркетинг, який рахує заявки, а не кліки", "Marketing that counts leads, not clicks"),
      text: [
        p("Часто бізнес працює з трьома підрядниками: один веде рекламу, другий робив сайт, третій «займається SEO». Кожен звітує своїми цифрами, а скільки коштує клієнт, ніхто не знає. Ми збираємо ці напрями разом.",
          "Businesses often work with three contractors: one runs ads, another built the site, a third \"does SEO\". Each reports their own numbers and nobody knows what a customer costs. We bring these together."),
        p("Спершу налаштовуємо відстеження заявок і продажів, потім запускаємо канали, які дадуть результат найшвидше, а сайт доробляємо під конверсію. Так ми вели кампанію для Бізнес-школи УКУ, що дала 146 реєстрацій на програму.",
          "First we set up lead and sales tracking, then launch the channels that will pay off fastest and improve the site for conversion. That's how we ran the UCU Business School campaign that brought 146 programme registrations."),
      ],
    },
    usesTitle: p("Що входить", "What's included"),
    uses: [
      c("Контекстна реклама", "Google Ads: пошук, Performance Max, Shopping і ремаркетинг.", "Search ads", "Google Ads: Search, Performance Max, Shopping and remarketing."),
      c("Таргетована реклама", "Instagram і Facebook з оптимізацією під заявки й продажі.", "Social ads", "Instagram and Facebook optimised for leads and sales."),
      c("SEO-просування", "Сторінки під запити клієнтів і технічне SEO.", "SEO", "Pages for customer queries and technical SEO."),
      c("Аналітика", "GA4, Tag Manager, офлайн-конверсії з CRM і звіти в Sheets.", "Analytics", "GA4, Tag Manager, offline conversions from the CRM and Sheets reports."),
      c("Лендінги", "Сторінки під кампанії, які ми самі розробляємо й тестуємо.", "Landing pages", "Campaign pages we build and test ourselves."),
      c("Автоматизація заявок", "Чат-боти, CRM і сповіщення, щоб заявки не губилися.", "Lead automation", "Chatbots, CRM and alerts so no lead gets lost."),
    ],
    stepsTitle: p("Як починаємо", "How we start"),
    steps: [
      c("Аудит", "Сайт, реклама, аналітика й конкуренти.", "Audit", "Site, ads, analytics and competitors."),
      c("Відстеження", "Заявки й продажі в GA4 і рекламних кабінетах.", "Tracking", "Leads and sales in GA4 and ad accounts."),
      c("Медіаплан", "Канали, бюджети й очікувана ціна заявки.", "Media plan", "Channels, budgets and expected cost per lead."),
      c("Запуск і тести", "Кампанії, креативи й лендінги.", "Launch and tests", "Campaigns, creatives and landing pages."),
      c("Звіт і оптимізація", "Щотижня дивимося на ціну клієнта.", "Report and optimise", "Weekly review of cost per customer."),
    ],
    extrasTitle: p("Окремі напрями", "Individual services"),
    extras: [
      lc("Google Ads", "Контекстна реклама під заявки й продажі.", "Google Ads", "Search ads for leads and sales.", "/services/google-ads"),
      lc("Реклама в Instagram і Facebook", "Таргетована реклама з Conversions API.", "Meta ads", "Social ads with Conversions API.", "/services/meta-ads"),
      lc("SEO-просування", "Органічний трафік із Google.", "SEO", "Organic traffic from Google.", "/services/seo-promotion"),
      lc("GA4 і конверсії", "Відстеження заявок до запуску реклами.", "GA4 and conversions", "Lead tracking before ads go live.", "/services/ga4-conversion-tracking"),
    ],
    results: [
      c("146 реєстрацій", "кампанія для Бізнес-школи УКУ", "146 registrations", "UCU Business School campaign"),
      c("Ціна клієнта", "а не ціна кліку", "Cost per customer", "not cost per click"),
      c("Одна команда", "реклама, сайт і аналітика", "One team", "ads, site and analytics"),
      c("Тижневі звіти", "у Telegram і Sheets", "Weekly reports", "in Telegram and Sheets"),
      c("Ваші кабінети", "доступи залишаються у вас", "Your accounts", "the access stays yours"),
      c("Без довгих контрактів", "помісячна співпраця", "No long contracts", "month-to-month"),
    ],
    stack: [
      s("Реклама", "Ads", "Google Ads, Meta Ads, LinkedIn і TikTok.", "Google Ads, Meta Ads, LinkedIn and TikTok.", ["googleads", "facebookads", "linkedin", "tiktok"]),
      s("Аналітика", "Analytics", "GA4, Tag Manager, Search Console, Hotjar.", "GA4, Tag Manager, Search Console, Hotjar.", ["ga4", "gtm", "gsc", "hotjar"]),
      s("Сайт і креативи", "Site and creative", "Figma, Webflow, Framer і Photoshop.", "Figma, Webflow, Framer and Photoshop.", ["figma", "webflow", "framer", "photoshop"]),
    ],
    faq: [
      q("Скільки коштує інтернет-маркетинг?", "Ведення одного рекламного каналу від $300 на місяць, комплекс з кількома каналами й SEO рахуємо після аудиту. Рекламний бюджет ви оплачуєте платформам напряму, ми не робимо на ньому націнку.",
        "How much does digital marketing cost?", "Managing one ad channel starts at $300 a month; a mix of channels plus SEO is priced after the audit. You pay ad budgets directly to the platforms, with no markup from us."),
      q("Чим займається агентство інтернет-маркетингу?", "Приводить клієнтів з інтернету: налаштовує рекламу в Google і соцмережах, просуває сайт у пошуку, вимірює, звідки приходять заявки, і перерозподіляє бюджет на найвигідніші канали.",
        "What does a digital marketing agency do?", "It brings customers from the internet: runs Google and social ads, grows the site in search, measures where leads come from and moves budget to the most profitable channels."),
      ADS_BUDGET,
      q("Чи можна почати з одного каналу?", "Так, і зазвичай так краще. Починаємо з каналу, де вже є попит (часто це Google Ads), а коли ціна заявки стабілізується, додаємо інші.",
        "Can we start with one channel?", "Yes, and it's usually better. We start where demand already exists (often Google Ads) and add others once cost per lead is stable."),
    ],
    pins: ["googleads", "meta", "googleanalytics", "googletagmanager", "googlesearchconsole"],
    articles: ["tarhetovana-reklama-v-instagram-tsina", "vidstezhennia-zaiavok-ga4", "google-ads-dlia-osvitnikh-prohram"],
    projects: ["projects/146-registrations-from-the-advertising-campaign-for-the-ucu-business-school"],
  },
];

