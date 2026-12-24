import { asLocale } from "@/app/lib/blog";
import { drawCover } from "@/app/lib/blog-cover";
import { NEWS_T, getStory } from "@/app/lib/news";

// og:image of a news story; drawn on the first request and cached
export const dynamic = "force-static";
export const revalidate = 86400;

export function generateStaticParams() {
  return [];
}

export async function GET(_req: Request, { params }: { params: { locale: string; id: string } }) {
  const locale = asLocale(params.locale);
  const story = locale && (await getStory(params.id, locale));
  if (!locale || !story) return new Response("Not found", { status: 404 });
  return drawCover({ title: story.title, label: NEWS_T[locale].h1, locale });
}
