import { roundUah } from "./uah";
import { BASEURL } from "@/app/lib/constances";
import { EMAIL } from "@/app/lib/email";

export type Locale = "uk" | "en";

const CYRILLIC = /[а-яіїєґ]/i;

/** A CMS value for the given locale, or undefined if the English page would get Ukrainian text
 *  (Storyblok falls back to the default language when a field has no English value). */
export function localized(value: unknown, locale: string): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  if (locale === "en" && CYRILLIC.test(value)) return undefined;
  return value;
}

export function pageUrl(path: string, locale: string): string {
  const clean = path === "/" ? "" : path;
  return `${BASEURL}${locale === "en" ? "/en" : ""}${clean}` || BASEURL;
}

/** canonical + hreflang (uk, en, x-default) for a path like "/services/online-store" or "/" */
export function alternates(path: string, locale: string) {
  const clean = path === "/" ? "" : path;
  return {
    canonical: locale === "en" ? `/en${clean}` : clean || "/",
    languages: {
      uk: clean || "/",
      en: `/en${clean}`,
      "x-default": clean || "/",
    },
  };
}

export function ogLocale(locale: string) {
  return locale === "en"
    ? { locale: "en_US", alternateLocale: ["uk_UA"] }
    : { locale: "uk_UA", alternateLocale: ["en_US"] };
}

export function defaultOgImage(locale: string) {
  return locale === "en" ? "/og/og-webrarium-en.jpg" : "/og/og-webrarium-uk.jpg";
}

/** Default social preview with size and alt, for openGraph.images / twitter.images. */
export function defaultOgImages(locale: string) {
  return [
    {
      url: defaultOgImage(locale),
      width: 1200,
      height: 630,
      alt:
        locale === "en"
          ? "Webrarium: Automate the boring. Grow the rest! AI agents, chatbots, integrations and websites"
          : "Webrarium: Автоматизуйте нудне. Розвивайте решту! AI-агенти, чат-боти, інтеграції та сайти",
    },
  ];
}

export const ORG_ID = `${BASEURL}/#organization`;

/** Official social profiles (also used for schema.org sameAs). */
export const SOCIAL_URLS = [
  "https://www.instagram.com/webrarium/",
  "https://www.facebook.com/wewebrarium",
  "https://www.threads.com/@webrarium",
];

export function organizationLd(locale: string) {
  const en = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Webrarium",
    url: en ? `${BASEURL}/en` : BASEURL,
    logo: `${BASEURL}/logo-512.png`,
    image: `${BASEURL}${defaultOgImage(locale)}`,
    description: en
      ? "Automate the boring. Grow the rest! Ukrainian studio for AI automation: chatbots and AI agents, Make, Zapier and n8n integrations, websites and Shopify stores."
      : "Автоматизуйте нудне. Розвивайте решту! Українська студія AI-автоматизації: чат-боти й AI-агенти, інтеграції в Make, Zapier і n8n, сайти та магазини на Shopify.",
    slogan: en ? "Automate the boring. Grow the rest!" : "Автоматизуйте нудне. Розвивайте решту!",
    email: EMAIL,
    telephone: "+380674614067",
    address: {
      "@type": "PostalAddress",
      streetAddress: en ? "14 Uhorska St" : "вул. Угорська, 14",
      addressLocality: en ? "Lviv" : "Львів",
      addressCountry: "UA",
    },
    areaServed: ["UA", "Worldwide"],
    sameAs: SOCIAL_URLS,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+380674614067",
      email: EMAIL,
      contactType: "customer service",
      availableLanguage: ["Ukrainian", "English"],
    },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[], locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path, locale),
    })),
  };
}

export function serviceLd(opts: { name: string; description?: string; path: string; locale: string; minPrice?: number; uahRate?: number; offers?: unknown }) {
  const currency = opts.uahRate ? "UAH" : "USD";
  const min = opts.minPrice && opts.uahRate ? roundUah(opts.minPrice * opts.uahRate) : opts.minPrice;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    url: pageUrl(opts.path, opts.locale),
    provider: { "@id": ORG_ID },
    areaServed: ["UA", "Worldwide"],
    sameAs: SOCIAL_URLS,
    ...(opts.offers
      ? { offers: opts.offers }
      : opts.minPrice
      ? { offers: { "@type": "Offer", priceCurrency: currency, priceSpecification: { "@type": "PriceSpecification", minPrice: min, priceCurrency: currency } } }
      : {}),
  };
}

/** <script type="application/ld+json"> payload; escapes "<" so content can't close the tag */
export function ldJson(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const LABELS = {
  uk: { home: "Головна", services: "Послуги", projects: "Проєкти" },
  en: { home: "Home", services: "Services", projects: "Projects" },
};

/** Home page title/description (kept in code, not in the CMS). */
export const HOME_META = {
  uk: {
    title: "Webrarium — AI-автоматизація, чат-боти та сайти для бізнесу",
    description:
      "Автоматизуйте нудне. Розвивайте решту! Чат-боти й AI-агенти, автоматизація в Make, Zapier і n8n, сайти та магазини на Shopify. Студія з України.",
  },
  en: {
    title: "Webrarium — AI Automation, Chatbots & Websites for Business",
    description:
      "Automate the boring. Grow the rest! Chatbots and AI agents, process automation in Make, Zapier and n8n, websites and Shopify stores. A studio from Ukraine.",
  },
};
