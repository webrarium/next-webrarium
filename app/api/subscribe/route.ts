import { type NextRequest, NextResponse } from "next/server";
import { checkFormToken, checkOrigin } from "@/app/utils/form-guard";
import { isEmail } from "@/app/utils/contact";
import { newsletterOn, sendConfirmation } from "@/app/lib/newsletter";

export const dynamic = "force-dynamic";

// Per server instance, so only a first line of defence; one address also gets at most one letter an hour.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 36e5);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(request: NextRequest) {
  const fail = (status: number) => NextResponse.json({ error: "Rejected" }, { status });
  if (!checkOrigin(request.headers.get("origin"))) return fail(403);
  if (!newsletterOn()) return fail(503);
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (body?.honeypot || !isEmail(email) || email.length > 200 || !checkFormToken(body?.token)) return fail(400);
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] || "?")) return fail(429);
  const ok = await sendConfirmation(email, body.locale === "en" ? "en" : "uk", request.nextUrl.origin).catch((e) => (console.error("newsletter", e), false));
  return ok ? NextResponse.json({ ok: true }) : fail(502);
}
