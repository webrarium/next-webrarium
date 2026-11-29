// Official list prices in USD per month, checked 29.11.2026 on webflow.com/pricing,
// framer.com/pricing and shopify.com/pricing. "yearly" = price per month on annual billing.
export type Platform = { id: string; name: string; yearly: number | null; monthly: number | null; feePct?: number; note: { uk: string; en: string } };
export const PLATFORMS_CHECKED = "2026-11-29";
export const PLATFORMS: Platform[] = [
  { id: "webflow-basic", name: "Webflow Basic", yearly: 15, monthly: 25, note: { uk: "без CMS: лендінг, візитка", en: "no CMS: landing page, business card site" } },
  { id: "webflow-premium", name: "Webflow Premium", yearly: 25, monthly: 39, note: { uk: "з CMS: блог, кейси, каталог", en: "with CMS: blog, case studies, catalogue" } },
  { id: "framer-basic", name: "Framer Basic", yearly: 10, monthly: 15, note: { uk: "до 30 сторінок", en: "up to 30 pages" } },
  { id: "framer-pro", name: "Framer Pro", yearly: 30, monthly: 45, note: { uk: "до 150 сторінок, staging", en: "up to 150 pages, staging" } },
  { id: "shopify-basic", name: "Shopify Basic", yearly: 29, monthly: 39, feePct: 2.9, note: { uk: "магазин; + комісія за оплати карткою", en: "store; + card processing fees" } },
  { id: "shopify-grow", name: "Shopify Grow", yearly: 79, monthly: 105, feePct: 2.7, note: { uk: "магазин з командою; + комісія за оплати", en: "store with a team; + card processing fees" } },
  { id: "own", name: "WordPress / Next.js", yearly: null, monthly: null, note: { uk: "без абонплати платформі: вкажіть свій хостинг", en: "no platform fee: enter your hosting" } },
];
