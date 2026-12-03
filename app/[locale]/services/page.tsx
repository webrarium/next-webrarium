import { alternates, defaultOgImage, ldJson, ogLocale, breadcrumbLd, LABELS } from "@/app/lib/seo";
import type { Metadata } from "next";
import ServicesCatalog from "@/app/components/Services/ServicesCatalog";
import GlobalContacts from "@/app/components/GlobalContacts";
import { SERVICES_CATALOG, SERVICES_PAGE } from "@/app/content/services-catalog";
import { SERVICE_CARDS } from "@/app/content/service-cards";

export const revalidate = 600;

const SITE = "https://webrarium.com";

export async function generateMetadata({ params: { locale } }: any): Promise<Metadata> {
  const en = locale === "en";
  const title = en ? SERVICES_PAGE.metaTitle.en : SERVICES_PAGE.metaTitle.uk;
  const description = en ? SERVICES_PAGE.metaDescription.en : SERVICES_PAGE.metaDescription.uk;
  const images = defaultOgImage(locale);
  return {
    title,
    description,
    openGraph: { url: en ? "/en/services" : "/services", title, description, images, siteName: "Webrarium", type: "website", ...ogLocale(locale) },
    twitter: { card: "summary_large_image", title, description, images },
    alternates: alternates("/services", locale),
  };
}

export default function Services({ params: { locale } }: any) {
  const en = locale === "en";
  const pre = en ? "/en" : "";
  const L = LABELS[en ? "en" : "uk"];
  const catalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: en ? "Webrarium services" : "Послуги Webrarium",
    url: `${SITE}${pre}/services`,
    itemListElement: SERVICES_CATALOG.map((g) => ({
      "@type": "OfferCatalog",
      name: en ? SERVICE_CARDS[g.slug].title.en : SERVICE_CARDS[g.slug].title.uk,
      url: `${SITE}${pre}/services/${g.slug}`,
      itemListElement: g.items.map((it) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: en ? it.name.en : it.name.uk,
          url: `${SITE}${pre}${it.href || `/services/${g.slug}`}`,
          provider: { "@type": "Organization", name: "Webrarium", url: SITE },
        },
      })),
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson([
          catalog,
          breadcrumbLd([{ name: L.home, path: "/" }, { name: L.services, path: "/services" }], locale),
        ])}
      />
      <main>
        <ServicesCatalog locale={locale} />
        <GlobalContacts locale={locale} />
      </main>
    </>
  );
}
