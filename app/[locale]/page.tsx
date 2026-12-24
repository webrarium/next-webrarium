
import { alternates, defaultOgImages, HOME_META, ogLocale } from "@/app/lib/seo";
import { applyOverrides } from "@/app/content/overrides";
import { withCodeCases } from "@/app/content/code-cases";
import { localPrices } from "@/app/lib/uah";
import StoryblokStory from "@storyblok/react/story";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 600;

// Strongest cases first; phones show the first three and a link to the rest
const CASE_ORDER = [
  "nic-medical",
  "website-development-for-the-100-life-clinic-network",
  "development-of-an-online-store-for-a-jewelry-brand",
  "creating-a-personal-online-store-for-an-artist",
];
const caseRank = (p: any) => {
  const i = CASE_ORDER.indexOf(p?.slug);
  return i < 0 ? CASE_ORDER.length : i;
};
function orderCases(story: any) {
  const body = (story?.content?.body || []).map((b: any) =>
    b.component === "projects_grid" && Array.isArray(b.projects_list)
      ? { ...b, home: true, projects_list: [...b.projects_list].sort((x: any, y: any) => caseRank(x) - caseRank(y)) }
      : b
  );
  return { ...story, content: { ...story.content, body } };
}

// Merge resolved relations back into story content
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

export async function generateMetadata({ params: { locale } }: HomeProps) {
  const rawSeoData = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/home?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}`,
    { next: { revalidate: 600 } }
  );
  const seoData = await rawSeoData.json();

  const m = locale === "en" ? HOME_META.en : HOME_META.uk;
  void seoData; // the CMS title/description/og_image are outdated; meta lives in code
  const images = defaultOgImages(locale);
  const Metadata: Metadata = {
    title: { absolute: m.title },
    description: m.description,
    openGraph: { ...ogLocale(locale), type: "website", url: locale === "en" ? "/en" : "/", siteName: "Webrarium", title: m.title, description: m.description, images },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images },
    alternates: alternates("/", locale),
  };
  return Metadata;
}

interface HomeProps {
  params: { locale: string };
}

export default async function Home({ params: { locale } }: HomeProps) {
  try {
    const { data } = await fetchData(locale);
    return <StoryblokStory story={data.story} />;
  } catch {
    return notFound();
  }
}

async function fetchData(locale: string) {
  const res = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/home?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}&resolve_relations=projects_grid.projects_list,services_grid.services_list`,
    { next: { revalidate: 600 } }
  );
  const json = await res.json();
  // Recent projects: the Nic Medical case goes first, in place of the UCU ads case
  const story = orderCases(withCodeCases(applyOverrides(mergeRels(json.story, json.rels), locale), locale, [
    "146-registrations-from-the-advertising-campaign-for-the-ucu-business-school",
  ]));
  return { data: { story: await localPrices(story, locale) } };
}
