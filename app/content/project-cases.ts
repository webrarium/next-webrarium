import { tmInject, TM_FAQ_EXTRA } from "./cases/tobimozhna";
import { balbyshevInject, BALBYSHEV_FAQ_EXTRA } from "./cases/balbyshev";
// Structured "challenges & tools" for each case. Shown instead of the free-text Storyblok block.
type Pair = { uk: string; en: string };
export type CaseChallenge = { title: Pair; text: Pair };
export type CaseExtras = {
  challenges: CaseChallenge[];
  tools: string[];
  toolsNote?: Pair;
  /** hero picture that replaces the Storyblok cover */
  cover?: { src: string; w: number; h: number; alt: Pair };
  /** Storyblok blocks (by component name) to hide on this case */
  hide?: string[];
  /** extra blocks inserted after the first block of the given component */
  inject?: (locale: "uk" | "en") => { after: string; blocks: any[] }[];
  /** date of the last edit made in code (ISO), for dateModified */
  updated?: string;
  /** extra FAQ items appended to the case FAQ (also used for FAQPage schema) */
  faqExtra?: { q: Pair; a: Pair }[];
}

const c = (ukT: string, ukD: string, enT: string, enD: string): CaseChallenge => ({
  title: { uk: ukT, en: enT },
  text: { uk: ukD, en: enD },
});

export const CASES: Record<string, CaseExtras> = {
  "146-registrations-from-the-advertising-campaign-for-the-ucu-business-school": {
    challenges: [
      c("Висока конкуренція", "Освітні курси й бізнес-школи активно рекламуються онлайн, тож за увагу аудиторії ми змагалися з сильними гравцями.",
        "Fierce competition", "Courses and business schools advertise heavily online, so we were competing with strong players for the audience's attention."),
      c("Стислі терміни", "Результат був потрібен швидко, з окупним ROI і ощадливим рекламним бюджетом.",
        "A tight timeline", "Results were needed fast, with a positive ROI and a lean ad budget."),
    ],
    tools: ["Google Ads", "Google Analytics", "Google Search Console", "Ahrefs", "Keyword Planner"],
    toolsNote: { uk: "І мізки PPC-фахівця, SEO-друга та маркетинг-менеджера.", en: "Plus the brains of a PPC specialist, an SEO friend and a marketing manager." },
  },
  "creating-a-personal-online-store-for-an-artist": {
    inject: balbyshevInject,
    faqExtra: BALBYSHEV_FAQ_EXTRA,
    updated: "2026-12-25",
    challenges: [
      c("Сильна вітрина", "Роботи мали виглядати онлайн не гірше, ніж на виставці в галереї.",
        "A strong showcase", "The work had to look online as good as it does on a gallery wall."),
      c("Продажі по всьому світу", "Потрібні були міжнародні платежі, доставка й зрозумілий процес замовлення.",
        "Worldwide sales", "The store needed international payments, shipping and a clear checkout."),
      c("Самостійність художника", "Художник мав сам керувати каталогом, без технічних знань і розробника.",
        "An independent artist", "The artist had to manage the catalogue himself, with no technical skills and no developer."),
      c("Видимість у пошуку", "Кожна робота отримала SEO-опис і правильні мета-дані.",
        "Search visibility", "Every work got an SEO description and proper metadata."),
    ],
    tools: ["Shopify", "Liquid", "Figma", "Google Workspace", "Ahrefs"],
  },
  "website-development-for-a-nonprofit-organization": {
    challenges: [
      c("Стислі терміни", "Сайт треба було запустити швидко і без компромісів у якості.",
        "Tight deadlines", "The site had to launch fast without compromising on quality."),
      c("Інтерактивність", "Анімовані рушники та інтерактивні історії потребували чимало технічних ресурсів.",
        "Interactivity", "Animated rushnyky (embroidered towels) and interactive stories took significant technical resources."),
      c("Швидкодія", "Сторінки мали швидко завантажуватися, а анімації працювати на будь-якому пристрої.",
        "Performance", "Pages had to load fast and the animations had to work on any device."),
    ],
    tools: [],
  },
  "development-of-an-online-store-for-a-jewelry-brand": {
    updated: "2026-12-26",
    cover: {
      src: "/cases/tobimozhna/cover.webp",
      w: 1476,
      h: 730,
      alt: { uk: "Прикраси Тобі Можна: каблучки, сережки й підвіска на градієнтному фоні", en: "Tobi Mozhna jewellery: rings, earrings and a pendant on a gradient background" },
    },
    inject: tmInject,
    faqExtra: TM_FAQ_EXTRA,
    challenges: [
      c("Презентація прикрас", "Магазин мав підкреслювати красу й майстерність кожного виробу.",
        "Showcasing the jewellery", "The store had to highlight the beauty and craftsmanship of every piece."),
      c("Зручні покупки", "Шлях від каталогу до оформлення замовлення мав бути інтуїтивним і коротким.",
        "Easy shopping", "The path from the catalogue to checkout had to be short and intuitive."),
      c("Більше продажів", "Простий і швидкий процес оплати мав підняти конверсію.",
        "More sales", "A simple, fast payment flow had to lift conversion."),
    ],
    tools: ["Shopify", "Liquid", "Figma", "Google Analytics", "Google Ads", "Google Search Console", "Ahrefs", "Keyword Planner", "HTML, CSS, JavaScript"],
  },
  "creation-of-3d-motion-animation-for-a-jewelry-brand": {
    challenges: [
      c("Реалістичний метал", "Срібло дає складні відблиски й заломлення світла, тож текстури й освітлення потребували точної роботи.",
        "Realistic metal", "Silver has complex reflections and refraction, so textures and lighting needed precise work."),
      c("Природний рух", "Анімація мала виглядати плавно й дорого, без «комп'ютерного» ефекту.",
        "Natural motion", "The animation had to feel smooth and premium, without a computer-generated look."),
      c("Єдиний стиль", "Ролики мали органічно вписатися в айдентику бренду.",
        "One style", "The videos had to fit naturally into the brand identity."),
      c("Терміни й бюджет", "Моделювання, текстури, світло, анімацію та рендер треба було вкласти в рамки проєкту.",
        "Timeline and budget", "Modelling, texturing, lighting, animation and rendering all had to fit the project's scope."),
    ],
    tools: ["Cinema 4D", "Redshift", "After Effects"],
  },
  "website-development-for-the-100-life-clinic-network": {
    challenges: [
      c("Сучасний сайт мережі", "Пацієнт має швидко знайти свою клініку й послугу, навіть з телефона.",
        "A modern network site", "Patients need to find their clinic and service fast, even on a phone."),
      c("Регіони в одній системі", "Регіональні відділення треба було об'єднати в єдиний сайт із каталогом клінік.",
        "Regions in one system", "Regional branches had to be brought together in one site with a clinic catalogue."),
      c("SEO в медичній тематиці", "Медичні запити конкурентні, тож оптимізація мала бути глибокою.",
        "Medical SEO", "Medical queries are competitive, so the optimisation had to go deep."),
      c("Реклама в різних містах", "Google Ads мали приводити звернення в кожному регіоні окремо.",
        "Ads across cities", "Google Ads had to bring in requests for every region separately."),
    ],
    tools: ["Webflow", "Figma", "Ahrefs", "Google Ads", "Google Analytics"],
  },
  "ebay-product-monitoring-system-with-telegram-alerts-and-interactive-dashboard": {
    challenges: [
      c("Нові оголошення одразу", "Система мала автоматично помічати нові й оновлені оголошення.",
        "New listings instantly", "The system had to spot new and updated listings automatically."),
      c("Фільтр продавців", "Продавців з низьким рейтингом потрібно було відсіювати.",
        "Seller filter", "Sellers with a low rating had to be filtered out."),
      c("Сповіщення в Telegram", "Алерти приходять з кнопками для швидких дій просто в чаті.",
        "Telegram alerts", "Alerts arrive with buttons for quick actions right in the chat."),
      c("Зручний дашборд", "Веб-інтерфейс для перегляду, фільтрації й керування товарами.",
        "A handy dashboard", "A web interface to browse, filter and manage products."),
      c("Паралельна обробка", "Багато пошукових запитів обробляються одночасно, без затримок.",
        "Parallel processing", "Many searches are processed at once, without delays."),
    ],
    tools: ["Python", "asyncio", "PostgreSQL", "eBay Browse API", "Telegram Bot API", "Fly.io", "Next.js", "TypeScript", "Supabase Realtime"],
    cover: {
      src: "/cases/ebay/cover.svg",
      w: 1600,
      h: 1000,
      alt: { uk: "Схема системи: eBay API, Python-сервіс, сповіщення в Telegram і live-дашборд", en: "System diagram: eBay API, Python service, Telegram alerts and a live dashboard" },
    },
    // the client's testimonial isn't in yet
    hide: ["testimonials"],
  },
};

/** The one result worth showing on a project card. Figures come from the case pages. */
export const CASE_METRICS: Record<string, Pair> = {
  "nic-medical": { uk: "2 160 пацієнтів у власній CRM", en: "2,160 patients in the clinic's own CRM" },
  "website-development-for-the-100-life-clinic-network": { uk: "$1,20 за пацієнта з реклами", en: "$1.20 per patient from ads" },
  "146-registrations-from-the-advertising-campaign-for-the-ucu-business-school": { uk: "146 реєстрацій за 21 день", en: "146 sign-ups in 21 days" },
  "creating-a-personal-online-store-for-an-artist": { uk: "×4 дохід від картин за квартал", en: "4x art revenue in one quarter" },
  "development-of-an-online-store-for-a-jewelry-brand": { uk: "ТТН створюються автоматично", en: "Shipping labels created automatically" },
};

// Tool name → icon key in app/lib/blog-tools.ts (others render as a plain pin)
export const TOOL_ICON: Record<string, string> = {
  Shopify: "shopify", Figma: "figma", "Google Analytics": "googleanalytics", "Google Ads": "googleads",
  "Google Search Console": "googlesearchconsole", Webflow: "webflow", Python: "python", "Next.js": "nextdotjs",
  "Telegram Bot API": "telegram", WordPress: "wordpress",
};
