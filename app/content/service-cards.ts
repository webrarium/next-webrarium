/** Short, equal-shape texts for service cards (home "We focus on" and /services grid). Keyed by service slug. */
type P = { uk: string; en: string };
export const SERVICE_CARDS: Record<string, { title: P; text: P; tools: string[] }> = {
  "ai-automation": {
    title: { uk: "Чат-боти та AI-агенти", en: "Chatbots & AI agents" },
    text: {
      uk: "Боти для Telegram, Instagram і сайту відповідають клієнтам 24/7, приймають заявки й працюють з вашою CRM.",
      en: "Bots for Telegram, Instagram and your website answer customers 24/7, take requests and work with your CRM.",
    },
    tools: ["claude", "telegram", "instagram"],
  },
  "company-websites": {
    title: { uk: "Сайти для бізнесу", en: "Business websites" },
    text: {
      uk: "Корпоративні сайти й лендінги, що приносять заявки: від прототипу до запуску, готового до SEO.",
      en: "Corporate sites and landing pages that bring in leads: from prototype to an SEO-ready launch.",
    },
    tools: ["webflow", "nextdotjs", "wordpress"],
  },
  "online-store": {
    title: { uk: "Інтернет-магазини під ключ", en: "Turnkey online stores" },
    text: {
      uk: "Магазини на Shopify і WooCommerce з онлайн-оплатою, доставкою Новою поштою та зручним каталогом.",
      en: "Stores on Shopify and WooCommerce with online payments, delivery integration and an easy catalogue.",
    },
    tools: ["shopify", "woocommerce", "googleanalytics"],
  },
  "digital-advertising": {
    title: { uk: "Реклама й аналітика", en: "Ads & analytics" },
    text: {
      uk: "Google Ads і Meta з налаштованим відстеженням заявок: видно, скільки коштує кожен клієнт.",
      en: "Google Ads and Meta with lead tracking set up, so you can see what every customer costs.",
    },
    tools: ["googleads", "meta", "googletagmanager"],
  },
  "business-automation": {
    title: { uk: "Автоматизація процесів", en: "Process automation" },
    text: {
      uk: "Зв'язуємо CRM, таблиці, пошту й месенджери через Make, Zapier і n8n, щоб рутина робилась сама.",
      en: "We connect your CRM, sheets, email and messengers with Make, Zapier and n8n so routine runs itself.",
    },
    tools: ["make", "zapier", "n8n"],
  },
  "product-design": {
    title: { uk: "UX/UI-дизайн", en: "UX/UI design" },
    text: {
      uk: "Дослідження, прототипи й дизайн-системи у Figma для сайтів і мобільних застосунків.",
      en: "Research, prototypes and design systems in Figma for websites and mobile apps.",
    },
    tools: ["figma", "framer"],
  },
};
