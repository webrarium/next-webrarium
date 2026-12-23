import { applyOverrides } from "@/app/content/overrides";

import { alternates, defaultOgImage, ogLocale } from "@/app/lib/seo";
import StoryblokStory from "@storyblok/react/story";
import type { Metadata } from "next";
import { withCodeCases } from "@/app/content/code-cases";

export const revalidate = 600;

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
    title: locale === "en" ? "Webrarium Portfolio: Websites, Stores, AI Case Studies" : "Портфоліо й кейси Webrarium: сайти, магазини, AI",
    description: locale === "en" ? "Webrarium case studies with numbers: company websites, Shopify stores, AI automation, chatbots, 3D and advertising for businesses in Ukraine and abroad." : "Кейси Webrarium з цифрами: корпоративні сайти, інтернет-магазини на Shopify, AI-автоматизація, чат-боти, 3D і реклама для бізнесу в Україні та за кордоном.",
    openGraph: {
      ...ogLocale(locale),
      images: defaultOgImage(locale),
    },
    alternates: alternates("/projects", locale),
  };
  return Metadata;
}

export default async function Projects({ params: { locale } }: any) {
  const { data } = await fetchData(locale);
  return <StoryblokStory story={data.story} locale={locale} />;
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
