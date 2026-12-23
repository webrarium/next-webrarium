import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getArticle } from "@/app/lib/blog";

export const dynamic = "force-dynamic";

function client() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? createClient(url, key) : null;
}

function pathFor(slug: string, locale: string) {
  const loc = locale === "en" ? "en" : "uk";
  const a = /^[a-z0-9-]+$/.test(slug) ? getArticle(slug, loc) : undefined;
  if (!a) return null;
  // counts are stored by the article id path, so they survive English slug changes
  return loc === "en" ? `/en/blog/${a.id}` : `/blog/${a.id}`;
}

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse/i;

// GET ?locale=uk → { views }
export async function GET(req: Request, { params }: { params: { slug: string } }) {
  const path = pathFor(params.slug, new URL(req.url).searchParams.get("locale") || "uk");
  const sb = client();
  if (!path || !sb) return NextResponse.json({ views: null }, { status: 404 });
  const { data, error } = await sb.from("page_views").select("views").eq("path", path).maybeSingle();
  if (error) return NextResponse.json({ views: null }, { status: 503 });
  return NextResponse.json({ views: Number(data?.views ?? 0) });
}

// POST ?locale=uk → counts one view, returns { views }
export async function POST(req: Request, { params }: { params: { slug: string } }) {
  const path = pathFor(params.slug, new URL(req.url).searchParams.get("locale") || "uk");
  const sb = client();
  if (!path || !sb) return NextResponse.json({ views: null }, { status: 404 });
  if (BOT.test(req.headers.get("user-agent") || "")) return GET(req, { params });
  const { data, error } = await sb.rpc("increment_page_view", { p_path: path });
  if (error) return NextResponse.json({ views: null }, { status: 503 });
  return NextResponse.json({ views: Number(data ?? 0) });
}
