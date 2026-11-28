import { getArticles } from "@/app/lib/blog";
import { renderCover } from "@/app/lib/blog-cover";

// Ukrainian cover; pre-rendered at build time for every article.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles("uk").map((a) => ({ slug: a.slug }));
}

export function GET(_req: Request, { params }: { params: { slug: string } }) {
  return renderCover(params.slug, "uk");
}
