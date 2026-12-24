import { newsRss } from "@/app/lib/news";

export const dynamic = "force-static";
export const revalidate = 1800;

export async function GET() {
  return new Response(await newsRss("en"), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
