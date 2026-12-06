import { applyOverrides } from "@/app/content/overrides";

import { alternates, defaultOgImage, ogLocale } from "@/app/lib/seo";
import StoryblokStory from "@storyblok/react/story";
import type { Metadata } from "next";
import { EN as NM_EN, UK as NM_UK } from "./nic-medical/content";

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
    title:
      seoData.story?.content?.title ||
      (locale === "en" ? "Webrarium | We create digital solutions" : "Webrarium | Створюємо цифрові рішення"),
    description:
      seoData.story?.content?.description ||
      (locale === "en"
        ? "Website development, chatbot development, marketing automation, product design, digital advertising."
        : "Створення сайтів, розробка чат-ботів, автоматизація маркетингу, продуктовий дизайн, цифрова реклама"),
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

// Case studies that live in code, not in Storyblok: shown first in the projects grid.
function withCodeCases(story: any, locale: string) {
  const T = locale === "en" ? NM_EN : NM_UK;
  const card = {
    id: "code-nic-medical",
    uuid: "code-nic-medical",
    slug: "nic-medical",
    full_slug: `${locale === "en" ? "en/" : ""}projects/nic-medical`,
    content: {
      title: T.title,
      description: T.cardDesc,
      cover: { filename: "/cases/nic-medical/crm-demo-poster.jpg", alt: T.ogAlt },
      project_site_link: { url: "https://nic-medical.ua" },
    },
  };
  const add = (node: any): any => {
    if (Array.isArray(node)) return node.map(add);
    if (!node || typeof node !== "object") return node;
    if (node.component === "projects_grid" && Array.isArray(node.projects_list) && node.projects_list.length && typeof node.projects_list[0] === "object") {
      if (node.projects_list.some((p: any) => p?.slug === "nic-medical")) return node;
      return { ...node, projects_list: [card, ...node.projects_list] };
    }
    const out: any = {};
    for (const k of Object.keys(node)) out[k] = add(node[k]);
    return out;
  };
  return story?.content ? { ...story, content: add(story.content) } : story;
}
