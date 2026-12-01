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
  "nick-medical": { cats: [C.automation, C.crm], tools: ["wordpress", "telegram"] },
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
