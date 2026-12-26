/**
 * Content kept in code instead of Storyblok.
 * Anything listed here replaces the Storyblok value for that page, component and field,
 * so text can be changed with a normal commit (no CMS needed).
 *
 *   OVERRIDES[storySlug][componentName][field] = { uk, en }
 *   or an array of { uk, en } — applied to the 1st, 2nd, 3rd… block of that component on the page
 */
import { REPLACED_SERVICE_SLUG, aiServiceCard } from "./ai-automation";
import { LOGOS } from "./subservices/logos";

/** Services that are no longer offered: hidden from grids, URLs redirect (next.config.mjs). */
export const HIDDEN_SERVICES = ["event-websites"];

type Localized = { uk: any; en: any }; // string or Storyblok rich-text doc
type Overrides = Record<string, Record<string, Record<string, Localized | Localized[]>>>;
// "_root" = fields of the story's root content (title, subtitle, meta…); applied wherever
// that story appears, including project cards on other pages.

const t = (text: string) => ({ type: "text", text });
const doc = (...paras: string[]) => ({ type: "doc", content: paras.map((p) => ({ type: "paragraph", content: [t(p)] })) });

/** Paragraphs with a bold title: shown as numbered step cards. */
const steps = (...items: [string, string][]) => ({
  type: "doc",
  content: items.map(([h, p]) => ({ type: "paragraph", content: [{ type: "text", text: h, marks: [{ type: "bold" }] }, t(" " + p)] })),
});

export const OVERRIDES: Overrides = {

  // ---------- Case studies: shorter <title>/description for search results ----------
  "projects/creating-a-personal-online-store-for-an-artist": {
    _root: {
      meta_title: { uk: "Shopify-магазин для художника: продажі ×4 | Webrarium", en: "Shopify Store for an Artist: 4x Growth in Art Sales | Webrarium" },
      meta_description: {
        uk: "Кейс: розробка магазину на Shopify для художника. 433 картини, доставка по світу, продажі ×4 за квартал. Як продавати картини онлайн, покроково.",
        en: "Case study: a Shopify art store with 433 works, worldwide shipping and 4x sales in a quarter. How to set up an online art store, step by step.",
      },
      title: { uk: "Shopify-магазин для художника: продаж картин онлайн по всьому світу", en: "Shopify Store for an Artist: Selling Art Online Worldwide" },
      subtitle: {
        uk: "Художник Олександр Балбишев хотів продавати картини напряму, без посередників. Ми зробили магазин на Shopify з нуля: дизайн, каталог, оплату й доставку. За перший квартал дохід від картин зріс у 4 рази.",
        en: "Artist Oleksandr Balbyshev wanted to sell paintings directly, without middlemen. We built a Shopify store from scratch: design, catalogue, payments and shipping. Art revenue grew 4x in the first quarter.",
      },
      description: {
        uk: "Онлайн-магазин картин на Shopify для сучасного художника: власна тема, каталог за серіями, картка роботи із сертифікатом і доставка по всьому світу.",
        en: "An online art store on Shopify for a contemporary artist: a custom theme, a catalogue by series, artwork pages with a certificate and worldwide shipping.",
      },
    },
    project_headline: {
      headline: { uk: "Інтернет-магазин картин замість посередників", en: "An online art store instead of middlemen" },
      text: {
        uk: doc(
          "Олександр Балбишев, український художник, пише олією на полотні й працює зі знайденими радянськими предметами. Його роботи є в приватних колекціях Європи, Північної Америки й Австралії. Покупці приходили із соцмереж та арт-майданчиків, і кожен продаж залежав від чужих правил і комісій.",
          "Потрібне було власне місце: інтернет-магазин, де видно всю творчість, а картину можна оплатити й отримати в іншій країні без довгого листування. Ми обрали Shopify, бо там уже є хостинг, кошик і безпечна оплата, а керувати каталогом може людина без технічних знань."
        ),
        en: doc(
          "Oleksandr Balbyshev is a Ukrainian artist who paints in oil on canvas and works with found Soviet objects. His pieces are in private collections across Europe, North America and Australia. Buyers came from social media and art platforms, and every sale depended on someone else's rules and commissions.",
          "He needed a place of his own: an online store that shows the whole body of work, where a painting can be paid for and delivered to another country without a long email thread. We chose Shopify because hosting, the cart and secure payments are already there, and a person with no technical skills can manage the catalogue."
        ),
      },
    },
    project_results_card: {
      text: [
        { uk: "магазин з нуля: каталог, кошик, онлайн-оплата, міжнародна доставка й мобільна версія", en: "a store from scratch: catalogue, cart, online payment, international shipping and a mobile version" },
        { uk: "зростання доходу від продажу картин за перший квартал після запуску магазину", en: "growth in art revenue in the first quarter after the store launched" },
        { uk: "власний магазин поруч із виставками й арт-майданчиками, з прямим контактом із покупцем", en: "his own store alongside exhibitions and art platforms, with direct contact with the buyer" },
      ],
    },
    project_realization: {
      title: { uk: "Етапи створення магазину на Shopify", en: "How we built the Shopify store" },
      text: {
        uk: steps(
          ["Вивчили ринок", "Подивилися, як показують роботи великі аукціони й галереї, визначили аудиторію й розібрали магазини конкурентів."],
          ["Зробили дизайн і тему", "Намалювали макети у Figma й зібрали власну тему на Liquid, у якій головне місце завжди займає картина."],
          ["Налаштували продажі", "Завантажили каталог, підключили кошик, оплату, доставку й потрібні додатки."],
          ["Підготували до пошуку", "Написали SEO-описи для робіт, налаштували метадані й показали художнику, як додавати картини самому."]
        ),
        en: steps(
          ["Studied the market", "We looked at how major auctions and galleries present works, defined the audience and went through competitors' stores."],
          ["Designed the theme", "We drew the layouts in Figma and built a custom Liquid theme where the painting always takes the main spot."],
          ["Set up sales", "We uploaded the catalogue and connected the cart, payments, shipping and the apps the store needed."],
          ["Prepared it for search", "We wrote SEO descriptions for the works, set up metadata and showed the artist how to add paintings himself."]
        ),
      },
    },
  },
  "projects/146-registrations-from-the-advertising-campaign-for-the-ucu-business-school": {
    _root: {
      meta_title: { uk: "146 реєстрацій за 21 день: реклама для бізнес-школи УКУ", en: "146 Sign-ups in 21 Days: Ads for UCU Business School" },
      meta_description: {
        uk: "Кейс: Google Ads і YouTube для бізнес-школи УКУ. 146 реєстрацій за 21 день і 73% конверсії відеоглядачів. Структура кампаній і що спрацювало.",
        en: "Case study: Google Ads and YouTube for UCU Business School. 146 registrations in 21 days and 73% video viewer conversion. Campaign setup and what worked.",
      },
    },
  },
  "projects/creation-of-3d-motion-animation-for-a-jewelry-brand": {
    _root: {
      meta_title: { uk: "3D-анімація для ювелірного бренду: кейс | Webrarium", en: "3D Jewelry Animation: Case Study and Process | Webrarium" },
      title: { uk: "3D-анімація прикрас для ювелірного бренду", en: "3D Jewelry Animation for a Jewellery Brand" },
    },
    project_headline: {
      headline: { uk: "Що таке 3D-анімація прикрас", en: "What 3D jewelry animation is" },
      text: {
        uk: doc("3D-анімація прикрас це ролик, у якому виріб змодельований на комп'ютері, а не знятий камерою. Вона показує блиск металу, каміння й дрібні деталі, які важко зняти на відео, і дозволяє отримати нові ракурси без повторної зйомки. Для цього бренду ми зробили моделі прикрас, матеріали, світло, рух і готові ролики для реклами."),
        en: doc("3D jewelry animation is a video where the piece is modelled on a computer rather than filmed. It shows the shine of metal, gems and fine details that are hard to capture on camera, and gives you new angles without another shoot. For this brand we made the jewellery models, materials, lighting, motion and finished clips for ads."),
      },
    },
  },
  "projects/ebay-product-monitoring-system-with-telegram-alerts-and-interactive-dashboard": {
    _root: {
      meta_title: { uk: "Моніторинг eBay з Telegram-алертами й дашбордом | Webrarium", en: "eBay Monitoring with Telegram Alerts & Dashboard | Webrarium" },
    },
  },
  "projects/website-development-for-the-100-life-clinic-network": {
    _root: {
      meta_title: { uk: "4700+ звернень: сайт і реклама для клінік 100% ЖИТТЯ", en: "4,700+ Leads: Website & Ads for 100% LIFE Clinics" },
      meta_description: {
        uk: "Кейс: сайт на Webflow, SEO та Google Ads для мережі клінік 100% ЖИТТЯ. 4700+ звернень за 6 місяців, $1.20 за пацієнта, +180% органіки за 3 місяці.",
        en: "Case study: a Webflow website, SEO and Google Ads for the 100% LIFE clinic network. 4,700+ leads in 6 months, $1.20 per patient, +180% organic in 3 months.",
      },
    },
  },

  // ---------- Services: sharper section titles and "why" cards (no generic marketing copy) ----------
  // H2s carry the real queries: "розробка сайтів" (720/міс), "створення сайту" (590), "сайт під ключ"
  "services/company-websites": {
    service_details: { title: { uk: "Етапи розробки сайту під ключ", en: "Turnkey website development, step by step" } },
    service_need: { title: { uk: "Створення сайту для бізнесу: що він дає компанії", en: "A website for your business: what it gives the company" } },
    service_instruments: { title: { uk: "Технології розробки сайтів", en: "Website development technologies" } },
    service_faq: { title: { uk: "Розробка сайтів: ціна, терміни та платформи", en: "Website development: cost, timeline and platforms" } },
    service_instruments_card: {
      title: [
        { uk: "Front-End: інтерфейс і анімації", en: "Front-end: interface and animation" },
        { uk: "Back-End: сервер, API та інтеграції", en: "Back-end: server, APIs and integrations" },
        { uk: "Фреймворки", en: "Frameworks" },
        { uk: "Системи управління контентом (CMS)", en: "Content management systems (CMS)" },
        { uk: "Бази даних", en: "Databases" },
        { uk: "Інструменти для дизайну та прототипування", en: "Design and prototyping tools" },
      ],
      instruments_list: [
        {
          uk: doc(
            "HTML5 і CSS3: семантична розмітка й адаптивна верстка під усі екрани.",
            "JavaScript і TypeScript: інтерактив, форми й калькулятори. TypeScript ловить помилки ще до запуску.",
            "React і Next.js: швидкі інтерфейси із серверним рендерингом, який добре індексує Google.",
            "GSAP і Lottie: плавні анімації й мікровзаємодії без втрати швидкості."
          ),
          en: doc(
            "HTML5 and CSS3: semantic markup and responsive layouts for every screen.",
            "JavaScript and TypeScript: interactivity, forms and calculators. TypeScript catches errors before launch.",
            "React and Next.js: fast interfaces with server rendering that Google indexes well.",
            "GSAP and Lottie: smooth animation and micro-interactions without losing speed."
          ),
        },
        {
          uk: doc(
            "Node.js: API, вебхуки й інтеграції із CRM, Telegram і платіжними сервісами.",
            "PHP: плагіни й теми WordPress і WooCommerce під ваші процеси.",
            "Python: парсери, обробка даних і AI-сервіси.",
            "REST і GraphQL API: обмін даними із Shopify, CRM, Google Sheets та іншими системами. Liquid для тем і секцій Shopify.",
            "Vercel, Render і GitHub: хостинг, автоматичний деплой і контроль версій."
          ),
          en: doc(
            "Node.js: APIs, webhooks and integrations with CRMs, Telegram and payment services.",
            "PHP: WordPress and WooCommerce plugins and themes built around your processes.",
            "Python: scrapers, data processing and AI services.",
            "REST and GraphQL APIs: data exchange with Shopify, CRMs, Google Sheets and other systems. Liquid for Shopify themes and sections.",
            "Vercel, Render and GitHub: hosting, automatic deployment and version control."
          ),
        },
        {
          uk: doc(
            "Next.js: наш основний фреймворк для швидких сайтів, зі статичною генерацією, серверним рендерингом та оптимізацією зображень.",
            "Express (Node.js): легкі сервери й API для інтеграцій.",
            "Django (Python): бекенд з адмінкою для проєктів з великою кількістю даних."
          ),
          en: doc(
            "Next.js: our main framework for fast sites, with static generation, server rendering and image optimisation.",
            "Express (Node.js): lightweight servers and APIs for integrations.",
            "Django (Python): a back end with an admin panel for data-heavy projects."
          ),
        },
        {
          uk: doc(
            "WordPress і WooCommerce: контентні сайти, блоги й магазини з власними плагінами.",
            "Webflow: маркетингові сайти, які команда оновлює сама, без розробника.",
            "Shopify: інтернет-магазини з оплатою, доставкою й інтеграціями.",
            "Storyblok: headless CMS із візуальним редактором для сайтів на Next.js.",
            "Framer: швидкі лендінги й промосторінки."
          ),
          en: doc(
            "WordPress and WooCommerce: content sites, blogs and shops with custom plugins.",
            "Webflow: marketing sites the team updates on its own, without a developer.",
            "Shopify: online stores with payments, shipping and integrations.",
            "Storyblok: a headless CMS with a visual editor for Next.js sites.",
            "Framer: quick landing pages and promo pages."
          ),
        },
        {
          uk: doc(
            "MySQL: база WordPress, WooCommerce і класичних PHP-проєктів.",
            "PostgreSQL і Supabase: надійні реляційні бази з авторизацією, файлами й API з коробки.",
            "MongoDB і Firebase: гнучкі структури даних і застосунки, що оновлюються в реальному часі."
          ),
          en: doc(
            "MySQL: the database behind WordPress, WooCommerce and classic PHP projects.",
            "PostgreSQL and Supabase: reliable relational databases with auth, file storage and an API out of the box.",
            "MongoDB and Firebase: flexible data structures and real-time apps."
          ),
        },
        {
          uk: doc(
            "Figma: прототипи, макети й дизайн-системи, з якими працюють і дизайнери, і розробники.",
            "Miro: карти сайту, сценарії користувача й воркшопи з клієнтом.",
            "Illustrator і Photoshop: іконки, ілюстрації й обробка фото.",
            "After Effects і Spline: моушн і 3D-елементи для сайту."
          ),
          en: doc(
            "Figma: prototypes, layouts and design systems shared by designers and developers.",
            "Miro: sitemaps, user flows and workshops with the client.",
            "Illustrator and Photoshop: icons, illustrations and photo retouching.",
            "After Effects and Spline: motion and 3D elements for the site."
          ),
        },
      ],
      instruments_logos: [
        ["html", "css", "js", "typescript", "react", "nextjs", "gsap", "lottie"],
        ["node", "php", "python", "graphql", "liquid", "vercel", "render", "github"],
        ["nextjs", "express", "django"],
        ["wordpress", "woocommerce", "webflow", "shopify", "storyblok", "framer"],
        ["mysql", "postgres", "supabase", "mongodb", "firebase"],
        ["figma", "miro", "illustrator", "photoshop", "aftereffects", "spline"],
      ].map((keys) => {
        const logos = keys.map((k) => LOGOS[k]).filter(Boolean);
        return { uk: logos, en: logos };
      }),
    },
    service_need_card: {
      title: [
        { uk: "Заявки, а не візитка", en: "Leads, not a business card" },
        { uk: "Довіра до того, як вам подзвонять", en: "Trust before the first call" },
        { uk: "Менше рутини для команди", en: "Less routine for the team" },
        { uk: "Видно, що працює", en: "You see what works" },
      ],
      description: [
        { uk: doc("Структура, тексти й форми проєктуються під одну дію: залишити заявку, записатися чи купити. Кожна сторінка послуги закінчується зрозумілим наступним кроком."), en: doc("Structure, copy and forms are designed around one action: leave a request, book or buy. Every service page ends with a clear next step.") },
        { uk: doc("Кейси з цифрами, відгуки, ціни й відповіді на типові питання знімають сумніви ще до розмови з менеджером. Для B2B це часто вирішальний аргумент."), en: doc("Case studies with numbers, reviews, prices and answers to common questions remove doubts before the first conversation. In B2B that is often the deciding factor.") },
        { uk: doc("Заявки одразу потрапляють у CRM і Telegram менеджеру, запис на консультацію йде в календар, а типові питання закриває FAQ або чат-бот."), en: doc("Leads go straight to your CRM and a manager's Telegram, consultations land in the calendar, and typical questions are covered by an FAQ or a chatbot.") },
        { uk: doc("GA4 і відстеження заявок налаштовуємо до запуску. Ви бачите, з якої реклами чи сторінки приходять клієнти і скільки коштує одна заявка."), en: doc("GA4 and lead tracking are set up before launch. You see which ads and pages bring clients and what one lead costs.") },
      ],
    },
  },
  // "автоматизація бізнесу" (140/міс) and "автоматизація бізнес процесів" (90/міс) have near-zero
  // keyword difficulty in UA (DataForSEO, Dec 2026): exact phrases go into H1, title and description.
  "services/business-automation": {
    _root: {
      title: { uk: "Автоматизація бізнесу та бізнес-процесів: Make, Zapier, n8n", en: "Business Process Automation: Make, Zapier, n8n" },
      subtitle: {
        uk: "Автоматизація бізнес-процесів під ключ: заявки самі потрапляють у CRM, замовлення створюють ТТН Нової пошти, звіти збираються в Google Sheets. Починаємо з процесу, що забирає найбільше годин.",
        en: "Business process automation done for you: leads land in the CRM, orders create shipments, reports build themselves in Google Sheets. We start with the process that eats the most hours.",
      },
      meta_title: { uk: "Автоматизація бізнес-процесів під ключ | Webrarium", en: "Business Process Automation Services | Webrarium" },
      meta_description: {
        uk: "Автоматизація бізнесу в Make, Zapier і n8n: заявки в CRM, Нова пошта й оплати, документи, звіти та AI-кроки. Рахуємо вартість і економію годин до старту.",
        en: "Business automation in Make, Zapier and n8n: leads into the CRM, shipping and payments, documents, reports and AI steps. Cost and hours saved estimated upfront.",
      },
    },
    service_details: { title: { uk: "Яку роботу забираємо у вашої команди", en: "The work we take off your team" } },
    service_details_card: {
      title: [
        { uk: "Ціни й залишки без ручної перевірки", en: "Prices and stock without manual checks" },
        { uk: "Замовлення без копіювання", en: "Orders without copy-pasting" },
        { uk: "Звіти, які збираються самі", en: "Reports that build themselves" },
        { uk: "Заявки, які не губляться", en: "Leads that don't get lost" },
      ],
      description: [
        { uk: doc("Збираємо ціни, наявність і відгуки з eBay, Amazon, Prom, Rozetka чи API постачальника. Ви бачите зміни в таблиці або отримуєте сповіщення в Telegram."), en: doc("We collect prices, stock and reviews from eBay, Amazon, Prom, Rozetka or a supplier's API. You see changes in a spreadsheet or get a Telegram alert.") },
        { uk: doc("Замовлення саме створює ТТН, оновлює статус і залишки та пише клієнту. Менеджер втручається лише тоді, коли щось пішло не за планом."), en: doc("An order creates its own shipping label, updates the status and stock and messages the customer. A manager steps in only when something goes off plan.") },
        { uk: doc("Продажі, прибутковість і залишки зводяться в один дашборд. Ніхто не витрачає вечір п'ятниці на Excel."), en: doc("Sales, margins and stock come together in one dashboard. Nobody spends Friday evening in Excel.") },
        { uk: doc("Сайт, CRM, доставка, бухгалтерія й месенджери обмінюються даними самі. Заявка з Instagram чи форми одразу стає угодою з відповідальним."), en: doc("Your site, CRM, delivery, accounting and messengers exchange data on their own. A lead from Instagram or a form becomes a deal with an owner right away.") },
      ],
    },
  },
  "services/online-store": {
    _root: {
      title: { uk: "Розробка інтернет-магазину під ключ — Shopify і WooCommerce", en: "Turnkey Online Store Development — Shopify & WooCommerce" },
      meta_title: { uk: "Інтернет-магазин під ключ на Shopify і WooCommerce | Webrarium", en: "Online Store Development: Shopify & WooCommerce | Webrarium" },
      meta_description: {
        uk: "Створюємо інтернет-магазини під ключ на Shopify і WooCommerce: дизайн, каталог, онлайн-оплата, Нова пошта, SEO й аналітика. Запуск за 4–8 тижнів.",
        en: "We build turnkey online stores on Shopify and WooCommerce: design, catalogue, online payments, shipping, SEO and analytics. Launch in 4–8 weeks.",
      },
    },
    service_details: { title: { uk: "Що входить у розробку магазину", en: "What online store development includes" } },
    service_need: { title: { uk: "Що дає власний інтернет-магазин", en: "What your own online store gives you" } },
    service_need_card: {
      title: [
        { uk: "Продажі без посередників", en: "Sales without middlemen" },
        { uk: "Оплата й доставка без ручної роботи", en: "Payments and delivery without manual work" },
        { uk: "Ваш бренд і ваші клієнти", en: "Your brand and your customers" },
        { uk: "Готовність до реклами", en: "Ready for advertising" },
      ],
      description: [
        { uk: doc("Каталог, кошик і оплата працюють цілодобово, а маржа не йде на комісії маркетплейсів. Instagram і реклама ведуть на ваш сайт, а не в Direct із питанням «ціна?»."), en: doc("Catalog, cart and checkout work around the clock, and your margin doesn't go to marketplace fees. Instagram and ads lead to your site, not to a DM asking for the price.") },
        { uk: doc("Онлайн-оплата, автоматичне створення ТТН Нової пошти, статуси замовлень і листи клієнтам налаштовуються один раз і далі працюють самі."), en: doc("Online payments, automatic Nova Poshta shipments, order statuses and customer emails are set up once and then run on their own.") },
        { uk: doc("Дизайн, тон і сервіс повністю ваші. База покупців залишається у вас: для повторних продажів, розсилок і програм лояльності."), en: doc("Design, tone and service are entirely yours. The customer base stays with you for repeat sales, newsletters and loyalty programs.") },
        { uk: doc("Pixel, GA4, товарний фід для Google і Meta та відстеження покупок налаштовуємо до запуску, тож реклама оптимізується на продажі з першого дня."), en: doc("Pixel, GA4, product feeds for Google and Meta and purchase tracking are set up before launch, so ads optimise for sales from day one.") },
      ],
    },
  },
  "services/product-design": {
    service_details: { title: { uk: "Що входить у дизайн продукту", en: "What product design includes" } },
    service_need: { title: { uk: "Навіщо дизайн до розробки", en: "Why design comes before development" } },
    service_need_card: {
      title: [
        { uk: "Рішення на основі даних", en: "Decisions based on data" },
        { uk: "Дешевше виправити в макеті", en: "Cheaper to fix in a mockup" },
        { uk: "Зрозуміле завдання для розробки", en: "A clear brief for developers" },
        { uk: "Метрики, а не смаки", en: "Metrics, not taste" },
      ],
      description: [
        { uk: doc("Інтерв'ю з користувачами, аналітика й аналіз конкурентів показують, що реально заважає купити чи залишити заявку, ще до того, як ми малюємо перший екран."), en: doc("User interviews, analytics and competitor research show what actually stops people from buying or leaving a request, before we draw the first screen.") },
        { uk: doc("Прототип перевіряємо на реальних людях за кілька днів. Змінити макет у Figma коштує в рази менше, ніж переписувати готовий код."), en: doc("We test the prototype with real people in a few days. Changing a Figma mockup costs many times less than rewriting finished code.") },
        { uk: doc("Дизайн-система з компонентами, станами й адаптивом для всіх екранів. Розробники не вгадують, а збирають за специфікацією."), en: doc("A design system with components, states and layouts for every screen. Developers build from a spec instead of guessing.") },
        { uk: doc("Після запуску порівнюємо конверсію, час виконання задач і кількість звернень у підтримку з тим, що було до редизайну."), en: doc("After launch we compare conversion, task completion time and support requests with the numbers before the redesign.") },
      ],
    },
  },
  "services/digital-advertising": {
    service_details: { title: { uk: "Як ми ведемо рекламу", en: "How we run your ads" } },
    service_need: { title: { uk: "Що дає реклама з правильною аналітикою", en: "What ads with proper analytics give you" } },
    service_need_card: {
      title: [
        { uk: "Платите за результат, а не за покази", en: "Pay for results, not impressions" },
        { uk: "Точна аудиторія", en: "The right audience" },
        { uk: "Рішення на цифрах", en: "Decisions based on numbers" },
        { uk: "Google і Meta разом", en: "Google and Meta together" },
      ],
      description: [
        { uk: doc("Налаштовуємо кампанії на заявки, реєстрації чи продажі й передаємо ці конверсії в рекламні системи, щоб алгоритми навчалися на тому, що приносить гроші."), en: doc("We set up campaigns for leads, registrations or sales and pass those conversions back to the ad platforms, so the algorithms learn from what brings revenue.") },
        { uk: doc("Пошукові запити, інтереси, ремаркетинг і схожі аудиторії. Мінус-слова й регулярна чистка трафіку відсікають тих, хто не стане клієнтом."), en: doc("Search queries, interests, remarketing and lookalike audiences. Negative keywords and regular traffic cleanup filter out people who won't become clients.") },
        { uk: doc("Вартість заявки й продажу по кожній кампанії видно у звіті. Бюджет переносимо туди, де вона нижча, а не туди, де більше кліків."), en: doc("Cost per lead and per sale for every campaign is visible in the report. We move budget to where it's lower, not where there are more clicks.") },
        { uk: doc("Пошук ловить готовий попит, соцмережі створюють новий. Разом вони дають стабільний потік заявок, як у кампанії для бізнес-школи УКУ."), en: doc("Search captures existing demand, social creates new demand. Together they give a steady flow of leads, as in our campaign for the UCU Business School.") },
      ],
    },
  },
  "projects/development-of-an-online-store-for-a-jewelry-brand": {
    _root: {
      title: {
        uk: "Інтернет-магазин на Shopify для ювелірного бренду «Тобі Можна»",
        en: "Shopify Online Store for the Tobi Mozhna Jewellery Brand",
      },
      subtitle: {
        uk: "Український бренд срібних прикрас із позолотою потребував магазину, який передає його маніфест і зручно продає. Ми розробили інтернет-магазин на Shopify з каталогом за типами прикрас, двома мовами, автоматичними ТТН Нової пошти й оплатою через Monobank, а також налаштували SEO й аналітику.",
        en: "A Ukrainian brand of silver and gold-plated jewellery needed a store that carries its manifesto and sells with ease. We built a Shopify store with a catalogue by jewellery type, two languages, automatic Nova Poshta shipments and Monobank payments, plus SEO and analytics.",
      },
      description: {
        uk: "Кейс: інтернет-магазин ювелірних прикрас на Shopify для бренду Тобі Можна — тема під бренд, каталог, двомовність, Нова пошта й Monobank, SEO та GA4.",
        en: "Case study: a Shopify jewellery store for the Tobi Mozhna brand — custom theme, catalogue, two languages, Nova Poshta and Monobank, SEO and GA4.",
      },
      meta_title: {
        uk: "Інтернет-магазин прикрас на Shopify: кейс «Тобі Можна» | Webrarium",
        en: "Shopify Jewellery Store Case Study: Tobi Mozhna | Webrarium",
      },
      meta_description: {
        uk: "Як ми створили магазин ювелірних прикрас на Shopify: тема під бренд, каталог за типами прикрас, покупка в 1 клік, Нова пошта, Monobank, SEO та аналітика.",
        en: "How we built a Shopify jewellery store: brand theme, catalogue by jewellery type, one-click purchase, Nova Poshta and Monobank, SEO and analytics.",
      },
    },
    project_headline: {
      headline: { uk: "«Тобі Можна»: ювелірний бренд, що є маніфестом", en: "Tobi Mozhna: a jewellery brand that is a manifesto" },
    },
    project_challenge_and_instruments: {
      challenge_title: { uk: "Виклики ювелірного e-commerce", en: "Jewellery e-commerce challenges" },
    },
    project_results: {
      title: { uk: "Результати інтернет-магазину", en: "Online store results" },
    },
    project_realization: {
      title: { uk: "Як ми розробляли магазин на Shopify", en: "How we built the Shopify store" },
    },
    testimonials: {
      title: { uk: "Відгук засновника бренду", en: "Feedback from the brand's founder" },
    },
    service_faq: {
      title: { uk: "Часті питання про ювелірний інтернет-магазин на Shopify", en: "FAQ: a Shopify jewellery store" },
    },
  },
  "projects/website-development-for-a-nonprofit-organization": {
    _root: {
      title: {
        uk: "Сайт для правозахисного проєкту «Вишиті болем»",
        en: "Website for the Vyshyti Bolem human rights project",
      },
      subtitle: {
        uk: "Проєкт документує сексуальне насильство, скоєне російськими військовими під час повномасштабного вторгнення, через історії, втілені у вишитих рушниках. Ми спроєктували й розробили сайт, який подає ці свідчення коректно щодо постраждалих, зрозуміло для міжнародної аудиторії й зручно для журналістів і правозахисників.",
        en: "The project documents sexual violence committed by Russian forces during the full-scale invasion through stories embodied in embroidered towels. We designed and built a website that presents these testimonies with respect for survivors, clearly for an international audience and conveniently for journalists and human rights advocates.",
      },
      description: {
        uk: "Сайт для правозахисного проєкту, що документує воєнні злочини сексуального насильства через вишиті рушники: концепція, UX/UI-дизайн, інтерактивна розробка й запуск.",
        en: "Website for a human rights project documenting wartime sexual violence through embroidered towels: concept, UX/UI design, interactive development and launch.",
      },
      meta_title: {
        uk: "Сайт для правозахисного проєкту «Вишиті болем» | Webrarium",
        en: "Human Rights Website: Vyshyti Bolem Case Study | Webrarium",
      },
      meta_description: {
        uk: "Кейс Webrarium: сайт для проєкту, що документує сексуальне насильство під час війни. Делікатна подача, інтерактивні історії, швидкодія на всіх пристроях.",
        en: "Case study: a website for a project documenting wartime sexual violence. Careful presentation, interactive stories and fast loading on every device.",
      },
    },
    project_headline: {
      headline: { uk: "Контекст і завдання", en: "Context and brief" },
      text: {
        uk: doc(
          "Організація збирає та публікує свідчення про сексуальне насильство, скоєне під час російського вторгнення. Кожна історія втілена у вишитому рушнику — традиційному українському символі пам'яті.",
          "Сайт мав стати основним публічним каналом проєкту: донести тему до української та міжнародної аудиторії, зберегти делікатність подачі й дати журналістам і правозахисникам зручний доступ до матеріалів."
        ),
        en: doc(
          "The organization collects and publishes testimonies of sexual violence committed during the Russian invasion. Each story is embodied in an embroidered towel, a traditional Ukrainian symbol of memory.",
          "The website had to become the project's main public channel: bring the topic to Ukrainian and international audiences, keep the presentation sensitive and give journalists and human rights advocates easy access to the materials."
        ),
      },
    },
    project_challenge_and_instruments: {
      challenge_title: { uk: "Виклики", en: "Challenges" },
      challenge_txt: {
        uk: doc(
          "Чутлива тема: подача мала бути коректною щодо постраждалих — без шокового контенту, з акцентом на гідність і факти.",
          "Стислі терміни: сайт потрібно було запустити швидко без компромісів щодо якості.",
          "Інтерактивність і швидкодія: анімовані рушники та інтерактивні історії мали швидко завантажуватися й коректно працювати на всіх пристроях."
        ),
        en: doc(
          "A sensitive topic: the presentation had to respect survivors — no shock content, with a focus on dignity and facts.",
          "Tight deadlines: the site had to launch quickly without compromising quality.",
          "Interactivity and performance: animated towels and interactive stories had to load fast and work correctly on every device."
        ),
      },
    },
    project_results: {
      title: { uk: "Результати", en: "Results" },
    },
    project_results_card: {
      title: [
        { uk: "Міжнародне охоплення", en: "International reach" },
        { uk: "Залученість", en: "Engagement" },
        { uk: "Глибина перегляду", en: "Depth of reading" },
      ],
      text: [
        {
          uk: "органічний трафік із різних країн: матеріали поширювали журналісти, правозахисники та міжнародні організації",
          en: "organic traffic from many countries: the materials were shared by journalists, human rights advocates and international organizations",
        },
        {
          uk: "відвідувачі проводять на сторінках значний час — інтерактивні історії спонукають читати до кінця",
          en: "visitors spend significant time on the pages — the interactive stories encourage reading to the end",
        },
        {
          uk: "низький показник відмов і висока глибина прокрутки: аудиторія вивчає матеріали, а не залишає сайт після першого екрана",
          en: "a low bounce rate and deep scrolling: visitors study the materials rather than leaving after the first screen",
        },
      ],
    },
    project_implementation: {
      title: { uk: "Що ми зробили", en: "What we did" },
    },
    project_implementation_card: {
      title: [
        { uk: "Концепція та UX/UI-дизайн", en: "Concept and UX/UI design" },
        { uk: "Розробка", en: "Development" },
        { uk: "Запуск", en: "Launch" },
      ],
      text: [
        {
          uk: doc("Візуальна мова на основі традиційної вишивки й рушників у поєднанні зі стриманою сучасною типографікою; структура, що веде від контексту до окремих історій."),
          en: doc("A visual language based on traditional embroidery and towels combined with restrained modern typography; a structure that leads from context to individual stories."),
        },
        {
          uk: doc("Інтерактивні рушники, що розкривають історії під час прокрутки, інтеграція відео й аудіо, адаптивна верстка та оптимізація швидкодії."),
          en: doc("Interactive towels that reveal stories on scroll, video and audio integration, responsive layout and performance optimization."),
        },
        {
          uk: doc("Тестування на різних пристроях і браузерах, базове SEO, підготовка матеріалів для поширення в соцмережах і через медіапартнерів."),
          en: doc("Testing across devices and browsers, technical SEO basics, and materials for distribution on social media and through media partners."),
        },
      ],
    },
  },
  home: {
    // first screen: what we do, for whom, the price of the first step and proof
    hero: {
      title: { uk: "Автоматизуємо заявки, ТТН і звіти для малого бізнесу", en: "We automate leads, shipping and reports for small businesses" },
      subtitle: {
        uk: "Підключаємо CRM, Нову пошту, Telegram та AI, щоб команда не копіювала дані вручну. Сценарій від $250.",
        en: "We connect your CRM, delivery service, Telegram and AI, so your team stops copying data by hand. From $250 per scenario.",
      },
      hero_cta_txt: { uk: "Розібрати мій процес", en: "Review my process" },
      cta_note: { uk: "30 хвилин онлайн, безкоштовно. Не любите дзвінки?", en: "30 minutes online, free. Not a fan of calls?" },
      hero_cta_txt2: { uk: "Опишіть задачу текстом", en: "Describe the task in writing" },
      proof: {
        uk: [
          { value: "4 700+", text: "звернень за 6 місяців для клінік «100% Життя»", href: "/projects/website-development-for-the-100-life-clinic-network" },
          { value: "$1,20", text: "за пацієнта з реклами в тому ж проєкті", href: "/projects/website-development-for-the-100-life-clinic-network" },
          { value: "×4", text: "дохід художника Балбишева від картин за перший квартал", href: "/projects/creating-a-personal-online-store-for-an-artist" },
          { value: "2 160", text: "пацієнтів у власній CRM клініки Нік Медікал", href: "/projects/nic-medical" },
        ],
        en: [
          { value: "4,700+", text: "contacts in 6 months for the 100% LIFE clinics", href: "/en/projects/website-development-for-the-100-life-clinic-network" },
          { value: "$1.20", text: "per patient from ads in the same project", href: "/en/projects/website-development-for-the-100-life-clinic-network" },
          { value: "4x", text: "art revenue for Oleksandr Balbyshev in the first quarter", href: "/en/projects/creating-a-personal-online-store-for-an-artist" },
          { value: "2,160", text: "patients in the Nic Medical clinic's own CRM", href: "/en/projects/nic-medical" },
        ],
      },
    },
    // process: four steps
    work_tl_card: {
      title: [
        { uk: "Знаходимо нудне", en: "Spot the boring" },
        { uk: "Проєктуємо процес", en: "Map the flow" },
        { uk: "Автоматизуємо", en: "Automate" },
        { uk: "Підтримуємо", en: "Support" },
      ],
      description: [
        {
          uk: "Розбираємо, де команда втрачає години: ручні ТТН, копіювання заявок, звіти, однакові відповіді клієнтам",
          en: "We find where your team loses hours: manual shipping labels, copy-pasting requests, reports, the same answers to customers",
        },
        {
          uk: "Проєктуємо, як дані рухаються між сервісами, що робить AI, а що — людина",
          en: "We map how data moves between your tools, and what AI does versus what a person does",
        },
        {
          uk: "Збираємо інтеграції, ботів, AI-асистентів і, якщо потрібно, сайт чи магазин",
          en: "We build the integrations, bots, AI assistants and, if needed, the website or store",
        },
        {
          uk: "Стежимо, щоб усе працювало, і допрацьовуємо систему, а ви займаєтесь тим, що справді рухає бізнес",
          en: "We keep the system running and improving while you focus on what actually grows the business",
        },
      ],
    },
    stack: {
      title: {
        uk: "Будуємо автоматизації, AI-асистентів і сайти, які знімають рутину з вашої команди",
        en: "We build automations, AI assistants and websites that take routine off your team",
      },
      subtitle: {
        uk: "У магазині «Тобі Можна» нове замовлення в Shopify саме стає накладною Нової пошти й друкується.",
        en: "At the Tobi Mozhna store, a new Shopify order becomes a Nova Poshta shipping label and prints itself.",
      },
    },
    partners: { title: { uk: "З ким ми працюємо", en: "Who we work with" } },
    testimonials: { title: { uk: "Що кажуть клієнти", en: "What clients say" } },
    clutch: { title: { uk: "Відзнаки Clutch", en: "Clutch awards" } },
  },
};

/** FAQ answers that replace the Storyblok ones: matched by page and by a piece of the old answer. */
const FAQ_ANSWERS: { page: string; old: RegExp; uk: string; en: string }[] = [
  {
    page: "services/company-websites",
    old: /\$ ?1[ ,]?500/,
    uk: "Лендінг від $300, корпоративний сайт від $1 000. Підсумок залежить від кількості сторінок, дизайну та інтеграцій. Детальний кошторис надаємо після брифу.",
    en: "A landing page starts at $300, a corporate website at $1,000. The total depends on the number of pages, design and integrations. We provide a detailed estimate after the brief.",
  },
  {
    page: "projects/creating-a-personal-online-store-for-an-artist",
    old: /\$ ?800/,
    uk: "Від $1 400. Сюди входять налаштування теми, каталог, оплата, доставка та базова SEO-оптимізація. Підсумок залежить від кількості товарів, дизайну й інтеграцій.",
    en: "From $1,400. This covers theme setup, the catalogue, payments, shipping and basic SEO. The total depends on the number of products, design and integrations.",
  },
  {
    page: "services/business-automation",
    old: /1–3 (місяц|month)/,
    uk: "Рахуємо це до старту: години рутини на місяць множимо на вартість години працівника й порівнюємо з ціною сценарію. Умовний приклад: 1 година на день, 21 робочий день, 200 грн за годину. Це 4 200 грн на місяць, тож сценарій за $250 окупається менш ніж за три місяці, без урахування підписки на Make чи Zapier. Якщо розрахунок не сходиться, скажемо про це на консультації.",
    en: "We work it out before we start: hours of routine per month times the cost of an employee's hour, compared with the price of the scenario. A sample calculation: 1 hour a day, 21 working days, $5 an hour. That's $105 a month, so a $250 scenario pays off in about two and a half months, not counting the Make or Zapier subscription. If the numbers don't add up, we'll say so on the call.",
  },
];

/** Old amounts inside Storyblok FAQ answers → the current "from" prices. */
const AMOUNTS: Record<string, [RegExp, string, string][]> = {
  "services/product-design": [[/\$ ?500(?!\d)/, "$200", "$200"]],
  "projects/development-of-an-online-store-for-a-jewelry-brand": [[/\$ ?1[ ,]?200/, "$1 400", "$1,400"]],
  "projects/website-development-for-a-nonprofit-organization": [[/\$ ?800/, "$1 000", "$1,000"]],
  "projects/ebay-product-monitoring-system-with-telegram-alerts-and-interactive-dashboard": [[/\$ ?300/, "$350", "$350"]],
};

const lang = (locale: string) => (locale === "en" ? "en" : "uk");
const storySlug = (story: any) =>
  (story?.full_slug || story?.slug || "").replace(/^en\//, "").replace(/\/$/, "");

/** Services grids: the AI Automation service goes first and replaces the old chatbot service. */
function patchServicesGrid(node: any, locale: string) {
  if (!Array.isArray(node.services_list) || typeof node.services_list[0] !== "object") return node;
  const rest = node.services_list.filter(
    (s: any) =>
      s?.slug !== REPLACED_SERVICE_SLUG && s?.slug !== "ai-automation" && !HIDDEN_SERVICES.includes(s?.slug)
  );
  return { ...node, services_list: [aiServiceCard(locale), ...rest] };
}

function applyFields(target: any, fields: Record<string, Localized | Localized[]> | undefined, n: number, l: "uk" | "en") {
  if (!fields) return;
  for (const [f, v] of Object.entries(fields)) {
    const val = Array.isArray(v) ? v[n] : v;
    if (val) target[f] = val[l];
  }
}

export function applyOverrides<T extends { slug?: string; full_slug?: string; content?: any }>(
  story: T,
  locale: string
): T {
  if (!story?.content) return story;
  const page = OVERRIDES[storySlug(story)] || {};
  const l = lang(locale);
  const seen: Record<string, number> = {};
  const walk = (node: any, isRoot = false): any => {
    if (Array.isArray(node)) return node.map((x) => walk(x));
    if (!node || typeof node !== "object") return node;
    // a resolved story nested in the content (e.g. a project card): apply its own _root overrides
    if (node.full_slug && node.content && typeof node.content === "object") {
      const nested = OVERRIDES[storySlug(node)];
      if (nested?._root) {
        const content = { ...node.content };
        applyFields(content, nested._root, 0, l);
        return { ...node, content };
      }
      return node;
    }
    let out: any = {};
    for (const k of Object.keys(node)) out[k] = walk(node[k]);
    if (isRoot) applyFields(out, page._root, 0, l);
    if (node.component) {
      const n = (seen[node.component] = (seen[node.component] ?? -1) + 1);
      if (!isRoot) applyFields(out, page[node.component], n, l);
      if (typeof out.answer === "string") {
        const fix = FAQ_ANSWERS.find((f) => f.page === storySlug(story) && f.old.test(out.answer));
        if (fix) out.answer = fix[l];
        for (const [old, uk, en] of AMOUNTS[storySlug(story)] || []) out.answer = out.answer.replace(old, () => (l === "en" ? en : uk));
      }
      if (node.component === "services_grid") out = patchServicesGrid(out, locale);
    }
    return out;
  };
  return { ...story, content: walk(story.content, true) };
}
