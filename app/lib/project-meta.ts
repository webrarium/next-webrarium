// Categories and tools shown as pins in a project's hero. Same for both languages.
import { TOOLS, type Tool } from "@/app/lib/blog-tools";

type Cat = { uk: string; en: string; service?: string };

const C = {
  ads: { uk: "реклама", en: "advertising", service: "digital-advertising" },
  store: { uk: "інтернет-магазин", en: "online store", service: "online-store" },
  site: { uk: "сайт", en: "website", service: "company-websites" },
  design: { uk: "UX/UI-дизайн", en: "UX/UI design", service: "product-design" },
  automation: { uk: "автоматизація", en: "automation", service: "business-automation" },
  seo: { uk: "SEO", en: "SEO" },
  crm: { uk: "CRM", en: "CRM" },
  motion: { uk: "3D-анімація", en: "3D animation" },
} satisfies Record<string, Cat>;

const META: Record<string, { cats: Cat[]; tools: string[] }> = {
  "146-registrations-from-the-advertising-campaign-for-the-ucu-business-school": { cats: [C.ads], tools: ["googleads"] },
  "creating-a-personal-online-store-for-an-artist": { cats: [C.store], tools: ["shopify"] },
  "website-development-for-a-nonprofit-organization": { cats: [C.site, C.design], tools: [] },
  "development-of-an-online-store-for-a-jewelry-brand": { cats: [C.store, C.seo, C.automation], tools: ["shopify", "novaposhta", "monobank", "googleanalytics", "googleads"] },
  "creation-of-3d-motion-animation-for-a-jewelry-brand": { cats: [C.motion], tools: [] },
  "website-development-for-the-100-life-clinic-network": { cats: [C.site, C.ads, C.seo], tools: ["webflow", "googleads"] },
  "ebay-product-monitoring-system-with-telegram-alerts-and-interactive-dashboard": { cats: [C.automation], tools: ["telegram"] },
  "nic-medical": { cats: [C.automation, C.crm], tools: ["wordpress", "telegram"] },
};

export function projectMeta(slug: string, locale: string) {
  const m = META[slug] || { cats: [], tools: [] };
  const en = locale === "en";
  return {
    cats: m.cats.map((c) => ({
      name: en ? c.en : c.uk,
      href: c.service ? `${en ? "/en" : ""}/services/${c.service}` : null,
    })),
    tools: m.tools.map((k) => TOOLS[k]).filter(Boolean) as Tool[],
  };
}

// Headline result shown next to a case in the projects list (only real numbers from the case).
type Pair = { uk: string; en: string };
const HIGHLIGHT: Record<string, { value: Pair; label: Pair }> = {
  "website-development-for-the-100-life-clinic-network": {
    value: { uk: "4700+", en: "4700+" },
    label: { uk: "звернень за 6 місяців", en: "contacts in 6 months" },
  },
  "146-registrations-from-the-advertising-campaign-for-the-ucu-business-school": {
    value: { uk: "146", en: "146" },
    label: { uk: "реєстрацій за 21 день", en: "sign-ups in 21 days" },
  },
  "creating-a-personal-online-store-for-an-artist": {
    value: { uk: "4×", en: "4×" },
    label: { uk: "ріст продажів за квартал", en: "sales growth in a quarter" },
  },
  "ebay-product-monitoring-system-with-telegram-alerts-and-interactive-dashboard": {
    value: { uk: "< 3 сек", en: "< 3 sec" },
    label: { uk: "від зміни ціни до алерту", en: "from price change to alert" },
  },
};

export function projectHighlight(slug: string, locale: string) {
  const h = HIGHLIGHT[slug];
  if (!h) return null;
  const l = locale === "en" ? "en" : "uk";
  return { value: h.value[l], label: h.label[l] };
}
