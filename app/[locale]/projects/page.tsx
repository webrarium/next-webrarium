import { applyOverrides } from "@/app/content/overrides";

import { alternates, defaultOgImage, ldJson, ogLocale } from "@/app/lib/seo";
import { BASEURL } from "@/app/lib/constances";
import StoryblokStory from "@storyblok/react/story";
import type { Metadata } from "next";
import { withCodeCases } from "@/app/content/code-cases";

export const revalidate = 600;

const PROJECTS_META = {
  uk: { title: "Портфоліо й кейси Webrarium: сайти, магазини, AI", description: "Кейси Webrarium з цифрами: корпоративні сайти, інтернет-магазини на Shopify, AI-автоматизація, чат-боти, 3D і реклама для бізнесу в Україні та за кордоном." },
  en: { title: "Webrarium Portfolio: Websites, Stores, AI Case Studies", description: "Webrarium case studies with numbers: company websites, Shopify stores, AI automation, chatbots, 3D and advertising for businesses in Ukraine and abroad." },
};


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

export async function generateMetadata({ params: { locale } }: any) {
  const pageSlug = "projects";
  const rawSeoData = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/${pageSlug}?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}`,
    { next: { revalidate: 600 } }
  );
  const seoData = await rawSeoData.json();

  const Metadata: Metadata = {
    // kept in code: Storyblok's title was too long for search results
    title: locale === "en" ? PROJECTS_META.en.title : PROJECTS_META.uk.title,
    description: locale === "en" ? PROJECTS_META.en.description : PROJECTS_META.uk.description,
    openGraph: {
      ...ogLocale(locale),
      images: defaultOgImage(locale),
    },
    alternates: alternates("/projects", locale),
  };
  return Metadata;
}

/** Case studies linked from the page (resolved Storyblok relations + code cases), in page order. */
function caseLinks(story: any) {
  const seen = new Map<string, string>();
  const walk = (v: any) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== "object") return;
    const slug: string | undefined = v.full_slug;
    if (typeof slug === "string" && /^(?:[a-z]{2}\/)?projects\/[^/]+\/?$/.test(slug)) {
      const path = slug.replace(/^(?:uk|en)\//, "").replace(/\/$/, "");
      if (!seen.has(path)) seen.set(path, v.content?.title || v.name || path);
    }
    Object.values(v).forEach(walk);
  };
  walk(story?.content);
  return Array.from(seen, ([path, name]) => ({ path, name }));
}

export default async function Projects({ params: { locale } }: any) {
  const { data } = await fetchData(locale);
  const en = locale === "en";
  const prefix = en ? "/en" : "";
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: en ? PROJECTS_META.en.title : PROJECTS_META.uk.title,
    description: en ? PROJECTS_META.en.description : PROJECTS_META.uk.description,
    url: `${BASEURL}${prefix}/projects`,
    inLanguage: en ? "en" : "uk",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: caseLinks(data.story).map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${BASEURL}${prefix}/${c.path}`,
        name: c.name,
      })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(ld)} />
      <StoryblokStory story={data.story} locale={locale} />
    </>
  );
}

async function fetchData(locale: string) {
  const res = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/projects?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}&resolve_relations=projects_grid.projects_list`,
    { next: { revalidate: 600 } }
  );
  const json = await res.json();
  const story = withCodeCases(applyOverrides(mergeRels(json.story, json.rels), locale), locale);
  return { data: { story } };
}
