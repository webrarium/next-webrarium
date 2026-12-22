import { createHash } from "crypto";

// Server-only: passes requests from the site to the Webrarium helpdesk (webrarium-desk on Vercel).
// The helpdesk is closed to the public. Vercel signs a short-lived token for this project on every
// request, and the helpdesk accepts only that token, so no shared password is needed.
const DESK_URL = process.env.DESK_URL || "https://webrarium-desk.vercel.app";

export async function toDesk(req: Request, path: string, body: BodyInit, timeout: number, type?: string): Promise<Response> {
  const token = req.headers.get("x-vercel-oidc-token") || process.env.VERCEL_OIDC_TOKEN;
  if (!token) throw new Error("no OIDC token");
  const r = await fetch(DESK_URL + path, {
    method: "POST",
    body,
    redirect: "manual",
    cache: "no-store",
    signal: AbortSignal.timeout(timeout),
    headers: { authorization: `Bearer ${token}`, "x-vercel-trusted-oidc-idp-token": token, ...(type ? { "content-type": type } : {}) },
  });
  if (r.status >= 300 && r.status < 400) throw new Error("helpdesk asked to sign in");
  return r;
}

/** Anonymous id for rate limits: the IP address itself is never stored or passed on. */
export function visitor(req: Request) {
  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "?";
  return createHash("sha256").update(`${process.env.FORM_SECRET || process.env.MY_PASSWORD || "webrarium"}:${ip}`).digest("hex").slice(0, 32);
}

export type Lead = { message: string; contact: string; name?: string; page?: string; kind: "widget" | "form" };
/** "ok" saved, "limit" too many, "down" the helpdesk did not take it. */
export async function sendLead(req: Request, lead: Lead): Promise<"ok" | "limit" | "down"> {
  try {
    const r = await toDesk(req, "/api/site/lead", JSON.stringify({ ...lead, visitor: visitor(req) }), 8_000, "application/json");
    if (r.ok) return "ok";
    if (r.status === 429) return "limit";
    console.error("helpdesk lead", r.status);
  } catch (e) {
    console.error("helpdesk lead", e instanceof Error ? e.message : e);
  }
  return "down";
}
/** Same country rule as in middleware.ts, which does not run for /api. */
export const blockedCountry = (req: Request) => ["RU", "BY"].includes((req.headers.get("x-vercel-ip-country") || "").toUpperCase());
