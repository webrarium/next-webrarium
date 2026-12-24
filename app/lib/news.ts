import fs from "fs";
import path from "path";
import { render, type Locale } from "@/app/lib/blog";

/**
 * Short AI news for /blog/news. One file per month: content/news/YYYY-MM.json, an array of items.
 * `date` is the day of the event (YYYY-MM-DD), `added` is when we posted it (ISO with offset).
 * Every item needs at least one source; put the primary one first. Texts are our own retelling.
 */
/** `story` (Markdown) turns an item into a page of its own at /blog/news/<id>: the main news of the day. */
type NewsText = { title: string; text: string; why: string; note?: string; story?: string; description?: string };
export type NewsTag = "models" | "agents" | "office" | "search" | "voice" | "security" | "law";
export type NewsItem = {
  id: string;
  date: string;
  added: string;
  tag: NewsTag;
  sources: { name: string; url: string }[];
} & NewsText;

const DIR = path.join(process.cwd(), "content/news");

/**
 * Live items come from the Neon project "webrarium-news" (table `news`) through a public read-only
 * function, so a scheduled task can publish without a deploy. An item there with the same id replaces
 * the bundled one, and status "hidden" removes it.
 */
const FEED = "https://br-dry-smoke-bh75nhhj-news.compute.c-10.eu-central-1.aws.neon.tech/";
type Raw = Omit<NewsItem, keyof NewsText> & Record<Locale, NewsText> & { status?: "published" | "hidden" };

async function liveNews(id?: string): Promise<Raw[]> {
  try {
    // A story asks under its own address, so a page opened right after publishing doesn't get an older cached list.
    const r = await fetch(id ? `${FEED}?story=${id}` : FEED, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`news feed ${r.status}`);
    return await r.json();
  } catch (e) {
    // At build time fall back to the bundled items; later let the refresh fail, so Next keeps the last good page.
    if (process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV === "development") return [];
    throw e;
  }
}

export async function getNews(locale: Locale, id?: string): Promise<NewsItem[]> {
  const bundled: Raw[] = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")));
  const byId = new Map([...bundled, ...(await liveNews(id))].map((n) => [n.id, n]));
  return Array.from(byId.values())
    .filter((n) => n.status !== "hidden")
    .map(({ uk, en, status, ...item }) => ({
      ...item,
      sources: item.sources.filter((s) => s.url.startsWith("https://")),
      ...(locale === "en" ? en : uk),
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || Date.parse(b.added) - Date.parse(a.added));
}

/** A news item that has a page of its own. */
export async function getStory(id: string, locale: Locale) {
  if (!/^[a-z0-9-]{3,60}$/.test(id)) return undefined;
  return (await getNews(locale, id)).find((n) => n.id === id && n.story);
}

/** Address of an item: its own page if it has a story, otherwise its place in the feed. */
export const newsPath = (n: NewsItem) => `/blog/news${n.story ? "/" : "#"}${n.id}`;

/** Story Markdown → HTML. It comes from a database, so raw HTML and non-http links are not let through. */
export function storyHtml(md: string) {
  return render(md.replace(/</g, "&lt;")).html.replace(/href="(?!https:\/\/|\/(?!\/))[^"]*"/g, 'href="#"');
}

export const newsFeedUrl = (l: Locale) => (l === "en" ? "/rss/news-en.xml" : "/rss/news.xml");

/** RSS 2.0 with the newest items. */
export async function newsRss(locale: Locale) {
  const t = NEWS_T[locale];
  const base = "https://webrarium.com";
  const pre = locale === "en" ? "/en" : "";
  const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const items = (await getNews(locale)).sort((a, b) => Date.parse(b.added) - Date.parse(a.added)).slice(0, 30);
  const self = `${base}${newsFeedUrl(locale)}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${x(t.h1)} | Webrarium</title>
<link>${base}${pre}/blog/news</link>
<description>${x(t.metaDescription)}</description>
<language>${locale}</language>
<atom:link href="${self}" rel="self" type="application/rss+xml"/>
${items
  .map(
    (n) => `<item><title>${x(n.title)}</title><link>${base}${pre}${newsPath(n)}</link><guid isPermaLink="false">webrarium-news-${n.id}</guid><pubDate>${new Date(n.added).toUTCString()}</pubDate><category>${x(t.tags[n.tag])}</category><description>${x(`${n.text} ${t.source}: ${n.sources.map((s) => s.name).join(", ")}.`)}</description></item>`
  )
  .join("\n")}
</channel></rss>`;
}

/** When the feed last changed, for the page header and the sitemap. */
export const newsUpdated = async () =>
  (await getNews("uk")).reduce((max, n) => (Date.parse(n.added) > Date.parse(max) ? n.added : max), "2026-12-24T00:00:00+02:00");

const lang = (l: Locale) => (l === "en" ? "en-GB" : "uk-UA");
export const newsDay = (d: string, l: Locale) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString(lang(l), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const newsStamp = (d: string, l: Locale) =>
  new Date(d).toLocaleString(lang(l), { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Kyiv" });

export const NEWS_T = {
  uk: {
    chip: "Новини AI",
    h1: "Новини AI",
    lead: "Коротко про те, що змінилося у світі штучного інтелекту, і що це дає бізнесу. Під кожною новиною дата й джерело, щоб ви могли перевірити нас.",
    metaTitle: "Новини AI українською: коротко, з джерелами | Webrarium",
    metaDescription: "Новини штучного інтелекту для бізнесу: нові моделі, ціни, агенти, AI-пошук. Коротко українською, з датою, джерелом і поясненням, що з цим робити.",
    why: "Що це дає бізнесу",
    source: "Джерело",
    sources: "Джерела",
    added: "Додано",
    updated: "Оновлено",
    latest: "Свіжі новини AI",
    all: "Усі новини",
    more: "Читати розбір",
    follow: "Стежити за новинами",
    lead_source: "Переказ і розбір Webrarium за матеріалами",
    digest: "Огляд місяця",
    tags: { models: "Моделі", agents: "Агенти", office: "Офіс", search: "AI-пошук", voice: "Голос", security: "Безпека", law: "Закони" },
  },
  en: {
    chip: "AI news",
    h1: "AI news",
    lead: "What changed in AI, in brief, and what it means for a business. Every item carries a date and a source, so you can check us.",
    metaTitle: "AI news for business: short, dated, with sources | Webrarium",
    metaDescription: "AI news for business: new models, prices, agents and AI search. Short items with a date, a source and a plain explanation of what to do about it.",
    why: "What it means for a business",
    source: "Source",
    sources: "Sources",
    added: "Added",
    updated: "Updated",
    latest: "Latest AI news",
    all: "All news",
    more: "Read more",
    follow: "Follow the news",
    lead_source: "Webrarium's summary and analysis, based on",
    digest: "Month in review",
    tags: { models: "Models", agents: "Agents", office: "Office", search: "AI search", voice: "Voice", security: "Security", law: "Law" },
  },
} as const;
