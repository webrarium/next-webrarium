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
      i("Розробка чат-ботів", "Chatbot development", "/services/chatbots-developing"),
      i("Розробка Telegram-ботів", "Telegram bot development", "/services/telegram-bots"),
      i("Чат-бот для Instagram", "Instagram chatbot", "/services/instagram-chatbot"),
      i("Чат-бот для сайту", "Website chatbot", "/services/website-chatbot"),
      i("AI-агенти для продажів", "AI sales agents", "/services/ai-sales-agents"),
      i("AI-підтримка клієнтів", "AI customer support", "/services/ai-customer-support"),
      i("Обробка пошти й документів з AI", "AI email and document processing", "/services/ai-document-processing"),
      i("AI-асистент для команди", "Internal AI assistant", "/services/ai-team-assistant"),
    ],
  },
  {
    slug: "business-automation",
    items: [
      i("Автоматизація в Make", "Make automation", "/services/make-automation"),
      i("Автоматизація в Zapier", "Zapier automation", "/services/zapier-automation"),
      i("Автоматизація в n8n", "n8n automation", "/services/n8n-automation"),
      i("Інтеграція CRM", "CRM integration", "/services/crm-integration"),
      i("CRM для інтернет-магазину", "CRM for online stores", "/services/crm-for-online-store"),
      i("Shopify і Нова пошта: ТТН автоматично", "Shopify and carrier: automatic shipments", "/services/shopify-nova-poshta-automation"),
      i("Звіти в Google Sheets", "Google Sheets reports", "/services/google-sheets-reports"),
    ],
  },
  {
    slug: "company-websites",
    items: [
      i("Корпоративний сайт", "Corporate website", "/services/corporate-website"),
      i("Лендінг", "Landing page", "/services/landing-page"),
      i("Сайт на Webflow", "Webflow website", "/services/webflow-website"),
      i("Сайт на Next.js", "Next.js website", "/services/nextjs-website"),
      i("Сайт на WordPress", "WordPress website", "/services/wordpress-website"),
      i("Сайт-візитка", "Business card website", "/services/business-card-website"),
      i("B2B-сайт і каталог", "B2B and catalogue website", "/services/b2b-catalog-website"),
      i("Редизайн і міграція сайту", "Redesign and migration", "/services/website-redesign-migration"),
      i("SEO-просування сайту", "SEO services", "/services/seo-promotion"),
      i("Технічне SEO і швидкість", "Technical SEO and speed", "/services/technical-seo"),
      i("Технічна підтримка сайту", "Website maintenance", "/services/website-support"),
      i("Розробка сайтів у Львові", "Website development in Lviv", "/services/website-development-lviv"),
    ],
  },
  {
    slug: "online-store",
    items: [
      i("Магазин на Shopify", "Shopify store", "/services/shopify-store"),
      i("Магазин на WooCommerce", "WooCommerce store", "/services/woocommerce-store"),
      i("Перенесення магазину на Shopify", "Migration to Shopify", "/services/shopify-migration"),
      i("Онлайн-оплата й доставка", "Payments and delivery", "/services/payments-delivery"),
      i("SEO для інтернет-магазину", "E-commerce SEO", "/services/ecommerce-seo"),
    ],
  },
  {
    slug: "digital-advertising",
    items: [
      i("Контекстна реклама Google Ads", "Google Ads", "/services/google-ads"),
      i("Таргетована реклама в Instagram і Facebook", "Facebook and Instagram ads", "/services/meta-ads"),
      i("LinkedIn Ads", "LinkedIn Ads", "/services/linkedin-ads"),
      i("GA4 і відстеження конверсій", "GA4 and conversion tracking", "/services/ga4-conversion-tracking"),
      i("Комплексний інтернет-маркетинг", "Digital marketing", "/services/internet-marketing"),
    ],
  },
  {
    slug: "product-design",
    items: [
      i("UX/UI-дизайн сайту", "Website UX/UI design", "/services/website-ux-ui-design"),
      i("Дизайн мобільного застосунку", "Mobile app design", "/services/mobile-app-design"),
      i("Дизайн-система у Figma", "Figma design system", "/services/figma-design-system"),
      i("Прототипування й UX-аудит", "Prototyping and UX audit", "/services/ux-audit"),
      i("3D і motion-анімація продукту", "3D and motion product animation", "/services/3d-motion-animation"),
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
    uk: "Послуги Webrarium: AI-автоматизація, чат-боти, сайти",
    en: "Webrarium Services: AI Automation, Chatbots, Websites",
  },
  metaDescription: {
    uk: "Telegram-боти й AI-агенти, автоматизація процесів у Make, Zapier і n8n, сайти, магазини на Shopify і WooCommerce, реклама та UX/UI-дизайн.",
    en: "Telegram bots and AI agents, business process automation in Make, Zapier and n8n, websites, Shopify and WooCommerce stores, advertising and UX/UI design.",
  },
};
