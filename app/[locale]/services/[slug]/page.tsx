import { localPrices } from "@/app/lib/uah";
import { nbuRate } from "@/app/components/PromoPrice/promo";
import StoryblokStory from "@storyblok/react/story";
import { withDepth } from "@/app/content/depth";
import { AI_SLUG, aiRelatedProjectSlugs, aiServiceMeta, aiServiceStory } from "@/app/content/ai-automation";
import { TG_SLUG, tgRelatedProjectSlugs, tgServiceMeta, tgServiceStory } from "@/app/content/telegram-bots";
import { PRICES } from "@/app/content/prices";
import { SUB_BY_SLUG, SUBSERVICES, subMeta, subStory } from "@/app/content/subservices";
import { notFound } from "next/navigation";
import GlobalContacts from "@/app/components/GlobalContacts";
import { applyOverrides } from "@/app/content/overrides";
import ArticleCard from "@/app/components/Blog/ArticleCard";
import blogStyles from "@/app/components/Blog/Blog.module.css";
import { asLocale, blogPath, getArticles, getCategories } from "@/app/lib/blog";
import Link from "next/link";
import CalcBanner from "@/app/components/Blog/CalcBanner";
import { PromoBar, PromoSection, promoOffer } from "@/app/components/PromoPrice/PromoPrice";
import { PROMO } from "@/app/components/PromoPrice/promo";
import { Metadata } from "next";
import {
  LABELS,
  alternates,
  breadcrumbLd,
  defaultOgImage,
  ldJson,
  localized,
  ogLocale,
  serviceLd,
} from "@/app/lib/seo";

function mergeRels(story: any, rels: any[]) {
  if (!rels?.length) return story;
  const relMap: Record<string, any> = {};
  rels.forEach((rel: any) => { relMap[rel.uuid] = rel; });
  function resolve(val: any): any {
    if (typeof val === "string" && relMap[val]) return relMap[val];
    if (Array.isArray(val)) return val.map(resolve);
    if (val && typeof val === "object") {
      const out: any = {};
      for (const k of Object.keys(val)) out[k] = resolve(val[k]);
      return out;
    }
    return val;
  }
  return { ...story, content: resolve(story.content) };
}

export const revalidate = 600;

export async function generateMetadata(props: any): Promise<Metadata> {
  return localPrices(await pageMeta(props), props.params.locale || "uk");
}

async function pageMeta({ params }: any): Promise<Metadata> {
  const locale = params.locale || "uk";
  if (SUB_BY_SLUG[params.slug] || params.slug === TG_SLUG) {
    const m = params.slug === TG_SLUG ? tgServiceMeta(locale) : subMeta(SUB_BY_SLUG[params.slug], locale);
    const ogImage = defaultOgImage(locale);
    return {
      title: m.title,
      description: m.description,
      openGraph: { url: `${locale === "en" ? "/en" : ""}/services/${params.slug}`, title: m.title, description: m.description, images: ogImage, siteName: "Webrarium", type: "website", ...ogLocale(locale) },
      twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ogImage },
      alternates: alternates(`/services/${params.slug}`, locale),
    } as Metadata;
  }
  if (params.slug === AI_SLUG) {
    const m = aiServiceMeta(locale);
    const ogImage = defaultOgImage(locale);
    return {
      title: m.title,
      description: m.description,
      keywords:
        locale === "en"
          ? "AI automation, AI agents for business, AI chatbot, chatbot development, Telegram bot, Instagram chatbot, Viber bot, WhatsApp bot, GPT integration, business process automation"
          : "AI-автоматизація, AI-агенти для бізнесу, впровадження ШІ в бізнес, чат-бот, розробка чат-ботів, Telegram-бот, чат-бот для Instagram, Viber-бот, Claude, ChatGPT, Gemini, Make, Zapier, n8n",
      openGraph: { url: `${locale === "en" ? "/en" : ""}/services/${params.slug}`, title: m.title, description: m.description, images: ogImage, siteName: "Webrarium", type: "website", ...ogLocale(locale) },
      twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ogImage },
      alternates: alternates(`/services/${AI_SLUG}`, locale),
    } as Metadata;
  }
  const serviceData = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/services/${params.slug}/?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}`,
    { next: { revalidate: 600 } }
  );
  if (serviceData.status === 404) {
    return {};
  }
  const service = await serviceData.json();

  // code overrides (app/content/overrides.ts) win over Storyblok for <title> and description too
  const content = applyOverrides(service.story, locale).content;
  const ogImage = defaultOgImage(locale);
  const title =
    localized(content.meta_title, locale) ||
    (localized(content.title, locale) ?? content.title) + " | Webrarium";
  const description =
    localized(content.meta_description, locale) || localized(content.subtitle, locale) || content.subtitle;
  const metadata: Metadata = {
    title,
    description,
    openGraph: {
      url: `${locale === "en" ? "/en" : ""}/services/${params.slug}`,
      title,
      description,
      images: ogImage,
      siteName: "Webrarium",
      type: "website",
      ...ogLocale(locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage,
    },
    alternates: alternates(`/services/${params.slug}`, locale),
  };
  return metadata;
}

export async function generateStaticParams() {
  const services = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/services/?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&resolve_relations=services_grid.services_list`,
    { next: { revalidate: 600 } }
  ).then((res) => res.json());

  const slugsUk = services.rels.map((service: any) => ({
    slug: service.slug,
    locale: "uk",
  }));
  const slugsEn = services.rels.map((service: any) => ({
    slug: service.slug,
    locale: "en",
  }));
  const statitParams = [
    ...slugsUk,
    ...slugsEn,
    { slug: AI_SLUG, locale: "uk" },
    { slug: AI_SLUG, locale: "en" },
    { slug: TG_SLUG, locale: "uk" },
    { slug: TG_SLUG, locale: "en" },
    ...SUBSERVICES.flatMap((s) => [{ slug: s.slug, locale: "uk" }, { slug: s.slug, locale: "en" }]),
  ];
  return statitParams;
}

export default async function ServicePage({ params: { locale, slug } }: any) {
  try {
    const { data } = await fetchData(locale, slug);
    data.story = await localPrices(withDepth(data.story, slug, locale), locale);
    const uahRate = locale === "en" ? undefined : await nbuRate();
    const content = data.story.content;
    const name = content.title;
    const faqItems: { question: string; answer: string }[] = ((content.body || []).find((b: any) => b.component === "service_faq")?.items || []).filter((x: any) => x.question && x.answer);
    const path = `/services/${slug}`;
    const L = locale === "en" ? LABELS.en : LABELS.uk;
    const isPromo = slug === PROMO.slug;
    const offers = isPromo ? await promoOffer() : undefined;
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={ldJson(await localPrices([
            serviceLd({
              name,
              description:
                localized(content.meta_description, locale) || localized(content.subtitle, locale),
              path,
              locale,
              minPrice: PRICES[slug]?.min,
              uahRate,
              offers,
            }),
            breadcrumbLd(
              [
                { name: L.home, path: "/" },
                { name: L.services, path: "/services" },
                ...(content.parent ? [{ name: content.parent.name, path: content.parent.href.replace(/^\/en/, "") }] : []),
                { name, path },
              ],
              locale
            ),
            // the same questions the page shows, whatever the source of the page
            ...(faqItems.length
              ? [
                  {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: faqItems.map((f) => ({
                      "@type": "Question",
                      name: f.question,
                      acceptedAnswer: { "@type": "Answer", text: f.answer },
                    })),
                  },
                ]
              : []),
          ], locale))}
        />
        {isPromo && <PromoBar locale={locale} />}
        <StoryblokStory story={data.story} />
        {isPromo && <PromoSection locale={locale} />}
        {calcKind(slug) && (
          <div className="container">
            <CalcBanner locale={asLocale(locale) || "uk"} kind={calcKind(slug)!} />
          </div>
        )}
        <RelatedArticles locale={locale} slug={slug} />
        <GlobalContacts locale={locale} />
      </>
    );
  } catch {
    // return 404 error
    return notFound();
  }
}
async function fetchData(locale: string, slug: string) {
  if (slug === AI_SLUG || slug === TG_SLUG || SUB_BY_SLUG[slug]) {
    const sub = SUB_BY_SLUG[slug];
    const related = sub ? sub.projects || [] : slug === TG_SLUG ? tgRelatedProjectSlugs() : aiRelatedProjectSlugs();
    let projects: any[] = [];
    if (related.length) try {
      const r = await fetch(
        `https://api.storyblok.com/v2/cdn/stories?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}&by_slugs=${related.join(",")}`,
        { next: { revalidate: 600 } }
      );
      if (r.ok) projects = (await r.json()).stories || [];
    } catch {}
    // keep the order given in the content file
    projects.sort((a: any, b: any) => related.indexOf(a.full_slug.replace(/^en\//, "")) - related.indexOf(b.full_slug.replace(/^en\//, "")));
    const story = sub ? subStory(sub, locale, projects) : slug === TG_SLUG ? tgServiceStory(locale, projects) : aiServiceStory(locale, projects);
    return { data: { story: story as any } };
  }
  const res = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/services/${slug}?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}&resolve_relations=services_grid.services_list,projects_grid.projects_list`,
    { next: { revalidate: 600 } }
  );
  if (!res.ok) throw new Error(`Failed to fetch service: ${slug}`);
  const json = await res.json();
  const story = applyOverrides(mergeRels(json.story, json.rels), locale);
  return { data: { story } };
}

/** Blog articles of the category that leads to this service. */
function calcKind(slug: string): "chatbot" | "site" | null {
  if (slug === "company-websites") return "site";
  if (slug === "ai-automation" || slug === TG_SLUG) return "chatbot";
  return SUB_BY_SLUG[slug]?.calc || null;
}

function RelatedArticles({ locale, slug }: { locale: string; slug: string }) {
  const l = asLocale(locale) || "uk";
  const sub = SUB_BY_SLUG[slug];
  if (sub?.articles?.length) {
    const all = getArticles(l);
    const picked = sub.articles.map((s) => all.find((a) => a.id === s)).filter(Boolean) as any[];
    if (picked.length) {
      return (
        <section>
          <div className="container">
            <h2>{l === "en" ? "From our blog" : "Статті в блозі"}</h2>
            <div className={blogStyles.grid}>
              {picked.slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} a={a} level={3} />
              ))}
            </div>
          </div>
        </section>
      );
    }
  }
  const cat = getCategories(l).find((c) => c.service.path.endsWith(`/services/${slug === TG_SLUG ? AI_SLUG : sub ? sub.parent : slug}`));
  if (!cat) return null;
  const articles = getArticles(l).filter((a) => a.category === cat.slug).slice(0, 3);
  if (!articles.length) return null;
  return (
    <section>
      <div className="container">
        <h2>{l === "en" ? "From our blog" : "Статті в блозі"}</h2>
        <div className={blogStyles.grid}>
          {articles.map((a) => (
            <ArticleCard key={a.slug} a={a} level={3} />
          ))}
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href={blogPath(l, `/blog/category/${cat.slug}`)} style={{ color: "#8fbf87" }}>
            {l === "en" ? `All articles: ${cat.name} →` : `Усі статті: ${cat.name} →`}
          </Link>
        </p>
      </div>
    </section>
  );
}
