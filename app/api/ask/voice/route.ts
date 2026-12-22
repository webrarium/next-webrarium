import { type NextRequest, NextResponse } from "next/server";
import { blockedCountry, toDesk, visitor } from "@/app/utils/desk";
import { checkOrigin } from "@/app/utils/form-guard";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Dictation: the recording is passed to the helpdesk for recognition and is not stored anywhere. */
export async function POST(request: NextRequest) {
  if (blockedCountry(request)) return NextResponse.json({ error: "Unavailable" }, { status: 451 });
  const origin = request.headers.get("origin");
  if (!origin || !checkOrigin(origin)) return NextResponse.json({ error: "Rejected" }, { status: 403 });
  const fd = await request.formData().catch(() => null);
  const audio = fd?.get("audio");
  if (!(audio instanceof File) || audio.size < 200 || audio.size > 4 * 1024 * 1024) return NextResponse.json({ error: "Bad recording" }, { status: 400 });
  const out = new FormData();
  out.append("audio", audio, audio.name);
  out.append("lang", fd!.get("lang") === "en" ? "en" : "uk");
  out.append("visitor", visitor(request));
  try {
    const r = await toDesk(request, "/api/site/voice", out, 55_000);
    const j = await r.json().catch(() => ({}));
    if (r.ok && typeof j.text === "string") return NextResponse.json({ text: j.text });
    return NextResponse.json({ error: "Not recognised" }, { status: r.status === 422 || r.status === 429 ? r.status : 502 });
  } catch (e) {
    console.error("ask voice", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Unavailable" }, { status: 502 });
  }
}
