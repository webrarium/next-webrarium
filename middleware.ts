import { i18nRouter } from "next-i18n-router";
import { i18nConfig } from "./i18nConfig";
import { NextRequest, NextResponse } from "next/server";

// Visitors from Russia and Belarus get 451 instead of the site. Vercel sets this header from the client IP.
const BLOCKED_COUNTRIES = new Set(["RU", "BY"]);

const BLOCKED_HTML = `<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Недоступно</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0b0b;color:#f2f2f2;font:18px/1.5 system-ui,sans-serif;text-align:center;padding:24px}</style></head><body><main><h1>Сайт недоступний у вашому регіоні</h1><p>This website is not available in your region.</p></main></body></html>`;

export function middleware(request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country");
  if (country && BLOCKED_COUNTRIES.has(country.toUpperCase())) {
    return new NextResponse(BLOCKED_HTML, {
      status: 451,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
        "cache-control": "private, no-store",
      },
    });
  }

  // The blog is Ukrainian-only: serve /blog/* from the uk locale regardless of the
  // language cookie (otherwise the router would bounce English visitors to /en/blog).
  const { pathname } = request.nextUrl;
  // Demo landing pages for prospects: static files in public/demo/<slug>/index.html
  // Instagram link-in-bio page: static file public/links/index.html
  if (pathname === "/links" || pathname === "/links/") {
    const url = request.nextUrl.clone();
    url.pathname = "/links/index.html";
    return NextResponse.rewrite(url);
  }
  if (pathname.startsWith("/demo/")) {
    const url = request.nextUrl.clone();
    url.pathname = `${pathname.replace(/\/$/, "")}/index.html`;
    return NextResponse.rewrite(url);
  }
  if (pathname === "/blog" || pathname.startsWith("/blog/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/uk${pathname}`;
    return NextResponse.rewrite(url);
  }
  return i18nRouter(request, i18nConfig);
}

export const config = {
  matcher: "/((?!api|static|.*\\..*|_next).*)",
};
