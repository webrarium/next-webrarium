/** "From" prices shown in the service hero and in Service JSON-LD. Amounts in USD. */
type Price = { min: number; uk: string; en: string };

const SITES: Price = { min: 300, uk: "Лендінг від $300 · корпоративний сайт від $1 000", en: "Landing page from $300 · corporate website from $1,000" };
const SCENARIO: Price = { min: 250, uk: "Від $250 за сценарій", en: "From $250 per scenario" };
const BOT: Price = { min: 600, uk: "Від $600", en: "From $600" };
const STORE: Price = { min: 1400, uk: "Від $1 400", en: "From $1,400" };
const ADS: Price = { min: 300, uk: "Від $300 на місяць за канал", en: "From $300 a month per channel" };

export const PRICES: Record<string, Price> = {
  "landing-page": { min: 300, uk: "Від $300", en: "From $300" },
  "corporate-website": { min: 1000, uk: "Від $1 000", en: "From $1,000" },
  "webflow-website": SITES,
  "nextjs-website": SITES,
  "website-redesign-migration": SITES,
  "website-development-lviv": SITES,
  "wordpress-website": SITES,
  "website-development-kyiv": SITES,
  "industry-websites": SITES,
  "website-for-clinic": SITES,
  "website-for-lawyer": SITES,
  "website-for-psychologist": SITES,
  "website-for-school": SITES,
  "website-for-restaurant": SITES,
  "business-card-website": { min: 245, uk: "9 800 грн до 31 грудня · запуск до тижня", en: "From $245 · launch within a week" },
  "b2b-catalog-website": { min: 1000, uk: "Від $1 000", en: "From $1,000" },
  "seo-promotion": { min: 300, uk: "Від $300 на місяць", en: "From $300 a month" },
  "seo-promotion-kyiv": { min: 300, uk: "Від $300 на місяць", en: "From $300 a month" },
  "seo-promotion-lviv": { min: 300, uk: "Від $300 на місяць", en: "From $300 a month" },
  "crm-for-online-store": { min: 500, uk: "Від $500", en: "From $500" },
  "internet-marketing": { min: 300, uk: "Від $300 на місяць за канал", en: "From $300 a month per channel" },
  "shopify-store": STORE,
  "woocommerce-store": STORE,
  "telegram-bots": { min: 350, uk: "Від $350", en: "From $350" },
  "website-chatbot": BOT,
  "instagram-chatbot": BOT,
  "make-automation": SCENARIO,
  "zapier-automation": SCENARIO,
  "n8n-automation": SCENARIO,
  "shopify-nova-poshta-automation": { min: 500, uk: "Від $500", en: "From $500" },
  "business-automation": SCENARIO,
  "online-store": STORE,
  "company-websites": SITES,
  "digital-advertising": ADS,
  "google-ads": ADS,
  "meta-ads": ADS,
  "linkedin-ads": ADS,
  "product-design": { min: 500, uk: "Дизайн лендінгу від $500 · мобільного застосунку від $2 000", en: "Landing page design from $500 · mobile app design from $2,000" },
  "website-ux-ui-design": { min: 500, uk: "Дизайн лендінгу від $500", en: "Landing page design from $500" },
  "mobile-app-design": { min: 2000, uk: "Від $2 000", en: "From $2,000" },
  "ai-automation": { min: 250, uk: "Чат-бот від $600 · автоматизація від $250 за сценарій", en: "Chatbot from $600 · automation from $250 per scenario" },
};
