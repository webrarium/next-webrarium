import { SUBSERVICES } from "@/app/content/subservices";
import { MetadataRoute } from "next";
import { getNews, newsUpdated } from "@/app/lib/news";
import { BASEURL } from "@/app/lib/constances";
import { CATEGORIES, articlePath, getArticleById, getArticles } from "@/app/lib/blog";

export const revalidate = 3600;

type SbStory = {
  full_slug: string;
  is_startpage: boolean;
  published_at: string | null;
};

// Lists every published story in a folder (not only the ones linked from the grid),
// so new services/projects get into the sitemap as soon as they are published.
async function listFolder(folder: string): Promise<SbStory[]> {
  const res = await fetch(
    `https://api.storyblok.com/v2/cdn/stories?version=published&starts_with=${folder}/&per_page=100&token=${process.env.STORYBLOK_ACCESS_TOKEN}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  const json = await res.json();
  return (json.stories || []).filter((s: SbStory) => !s.is_startpage);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();
  const staticRoutes = ["", "/projects", "/services", "/privacy-policy", "/uikit"].map(
    (path) => ({ path, lastModified: now })
  );

  const [services, projects] = await Promise.all([
    listFolder("services"),
    listFolder("projects"),
  ]);
  const dynamicRoutes = [
    // AI Automation lives in code; it replaces the old chatbot service
    { full_slug: "services/ai-automation", is_startpage: false, published_at: now },
    { full_slug: "services/telegram-bots", is_startpage: false, published_at: now },
    // Case studies that live in code
    { full_slug: "projects/nic-medical", is_startpage: false, published_at: "2026-12-06T00:00:00.000Z" },
    ...SUBSERVICES.map((s) => ({ full_slug: `services/${s.slug}`, is_startpage: false, published_at: now })),
    ...services.filter(
      (s) => !s.full_slug.includes("chatbots-developing") && !s.full_slug.includes("event-websites")
    ),
    ...projects,
  ].map((s) => ({
    path: `/${s.full_slug.replace(/\/$/, "")}`,
    lastModified: s.published_at || now,
  }));

  const seen = new Set<string>();
  const routes = [...staticRoutes, ...dynamicRoutes].filter(({ path }) => {
    if (seen.has(path)) return false;
    seen.add(path);
    return true;
  });

  // Blog: index, categories, articles in both languages (same slugs), uk is x-default
  const blogEntry = (path: string, has: { uk: boolean; en: boolean }, lastModified: string) => {
    const languages: Record<string, string> = {};
    if (has.uk) languages.uk = `${BASEURL}${path}`;
    if (has.en) languages.en = `${BASEURL}/en${path}`;
    languages["x-default"] = has.uk ? `${BASEURL}${path}` : `${BASEURL}/en${path}`;
    const urls = [has.uk ? `${BASEURL}${path}` : null, has.en ? `${BASEURL}/en${path}` : null].filter(Boolean) as string[];
    return urls.map((url) => ({ url, lastModified, alternates: { languages } }));
  };
  const ids = Array.from(new Set([...getArticles("uk"), ...getArticles("en")].map((a) => a.id)));
  // articles can have different slugs per language, so build their entries from full paths
  const articleEntry = (id: string) => {
    const a = getArticleById(id, "uk") || getArticleById(id, "en")!;
    const p = { uk: articlePath(id, "uk"), en: articlePath(id, "en") };
    const languages: Record<string, string> = {};
    if (p.uk) languages.uk = `${BASEURL}${p.uk}`;
    if (p.en) languages.en = `${BASEURL}${p.en}`;
    languages["x-default"] = `${BASEURL}${p.uk || p.en}`;
    const lastModified = new Date(a.updated).toISOString();
    return [p.uk, p.en].filter(Boolean).map((x) => ({ url: `${BASEURL}${x}`, lastModified, alternates: { languages } }));
  };
  const blog = [
    ...blogEntry("/blog", { uk: true, en: true }, now),
    ...blogEntry("/blog/news", { uk: true, en: true }, new Date(await newsUpdated()).toISOString()),
    ...(await getNews("uk")).filter((n) => n.story).flatMap((n) => blogEntry(`/blog/news/${n.id}`, { uk: true, en: true }, new Date(n.added).toISOString())),
    ...CATEGORIES.flatMap((c) => blogEntry(`/blog/category/${c.slug}`, { uk: true, en: true }, now)),
    ...ids.flatMap(articleEntry),
  ];

  return [...routes.map(({ path, lastModified }) => ({
    url: `${BASEURL}${path}`,
    lastModified,
    alternates: {
      languages: {
        uk: `${BASEURL}${path}`,
        en: `${BASEURL}/en${path}`,
        "x-default": `${BASEURL}${path}`,
      },
    },
  })), ...blog];
}
