/**
 * /services catalogue: every direction with its narrower services.
 * An item with its own page links there; the rest point to the direction page for now.
 * Add a dedicated page later by giving the item an `href`.
 */
type P = { uk: string; en: string };
export type CatalogItem = { name: P; href?: string };
export type CatalogGroup = { slug: string; items: CatalogItem[] };

const i = (uk: string, en: string, href?: string): CatalogItem => ({ name: { uk, en }, href });

export const SERVICES_CATALOG: CatalogGroup[] = [
  {
    slug: "ai-automation",
    items: [
      i("Розробка Telegram-ботів", "Telegram bot development", "/services/telegram-bots"),
      i("Чат-бот для Instagram", "Instagram chatbot"),
      i("Чат-бот для сайту", "Website chatbot"),
      i("AI-агенти для продажів", "AI sales agents"),
      i("AI-підтримка клієнтів", "AI customer support"),
      i("Обробка пошти й документів з AI", "AI email and document processing"),
      i("AI-асистент для команди", "Internal AI assistant"),
    ],
  },
  {
    slug: "business-automation",
    items: [
      i("Автоматизація в Make", "Make automation"),
      i("Автоматизація в Zapier", "Zapier automation"),
      i("Автоматизація в n8n", "n8n automation"),
      i("Інтеграція CRM", "CRM integration"),
      i("Shopify і Нова пошта: ТТН автоматично", "Shopify and carrier: automatic shipments"),
      i("Звіти в Google Sheets", "Google Sheets reports"),
    ],
  },
  {
    slug: "company-websites",
    items: [
      i("Корпоративний сайт", "Corporate website"),
      i("Лендінг", "Landing page"),
      i("Сайт на Webflow", "Webflow website"),
      i("Сайт на Next.js", "Next.js website"),
      i("Редизайн і міграція сайту", "Redesign and migration"),
      i("Технічне SEO і швидкість", "Technical SEO and speed"),
    ],
  },
  {
    slug: "online-store",
    items: [
      i("Магазин на Shopify", "Shopify store"),
      i("Магазин на WooCommerce", "WooCommerce store"),
      i("Перенесення магазину на Shopify", "Migration to Shopify"),
      i("Онлайн-оплата й доставка", "Payments and delivery"),
      i("SEO для інтернет-магазину", "E-commerce SEO"),
    ],
  },
  {
    slug: "digital-advertising",
    items: [
      i("Google Ads", "Google Ads"),
      i("Реклама в Facebook та Instagram", "Facebook and Instagram ads"),
      i("LinkedIn Ads", "LinkedIn Ads"),
      i("GA4 і відстеження конверсій", "GA4 and conversion tracking"),
    ],
  },
  {
    slug: "product-design",
    items: [
      i("UX/UI-дизайн сайту", "Website UX/UI design"),
      i("Дизайн мобільного застосунку", "Mobile app design"),
      i("Дизайн-система у Figma", "Figma design system"),
      i("Прототипування й UX-аудит", "Prototyping and UX audit"),
      i("3D і motion-анімація продукту", "3D and motion product animation"),
    ],
  },
];

export const SERVICES_PAGE = {
  h1: { uk: "Послуги", en: "Services" },
  lead: {
    uk: "Автоматизуйте нудне. Розвивайте решту! Шість напрямів і понад тридцять конкретних послуг: від Telegram-бота до інтернет-магазину під ключ. Оберіть, що потрібно, або напишіть, і ми підкажемо, з чого почати.",
    en: "Automate the boring. Grow the rest! Six directions and over thirty specific services, from a Telegram bot to a turnkey online store. Pick what you need, or message us and we'll suggest where to start.",
  },
  metaTitle: {
    uk: "Послуги Webrarium: чат-боти, AI-автоматизація, сайти та інтернет-магазини",
    en: "Webrarium Services: Chatbots, AI Automation, Websites & Online Stores",
  },
  metaDescription: {
    uk: "Розробка Telegram-ботів і AI-агентів, автоматизація бізнес-процесів у Make, Zapier і n8n, сайти, інтернет-магазини на Shopify і WooCommerce, реклама та UX/UI-дизайн.",
    en: "Telegram bots and AI agents, business process automation in Make, Zapier and n8n, websites, Shopify and WooCommerce stores, advertising and UX/UI design.",
  },
};
