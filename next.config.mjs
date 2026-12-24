import fs from "fs";
import path from "path";

// English blog articles may set `slug:` in frontmatter. Old URLs (/en/blog/<file name>)
// and the language switcher's guesses (/blog/<english slug>) redirect to the right one.
function blogSlugRedirects() {
  const dir = path.join(process.cwd(), "content/blog/en");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).flatMap((f) => {
    const id = f.replace(/\.md$/, "");
    const m = fs.readFileSync(path.join(dir, f), "utf8").match(/^---[\s\S]*?^slug:\s*["']?([a-z0-9-]+)["']?\s*$/m);
    const slug = m && m[1];
    if (!slug || slug === id) return [];
    return [
      { source: `/en/blog/${id}`, destination: `/en/blog/${slug}`, permanent: true },
      { source: `/blog/${slug}`, destination: `/blog/${id}`, permanent: true },
      { source: `/uk/blog/${slug}`, destination: `/blog/${id}`, permanent: true },
    ];
  });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // files read with fs at request time (blog Markdown + fonts for cover images)
    outputFileTracingIncludes: {
      "/api/blog-cover/[slug]": ["./content/blog/**/*", "./public/fonts/**/*", "./public/logos/tools/**/*"],
      "/api/blog-cover/en/[slug]": ["./content/blog/**/*", "./public/fonts/**/*", "./public/logos/tools/**/*"],
      "/[locale]/blog/**": ["./content/blog/**/*", "./content/news/**/*"],
      "/api/news-cover/[locale]/[id]": ["./content/news/**/*", "./public/fonts/**/*"],
      "/rss/**": ["./content/news/**/*"],
      "/[locale]/services/[slug]": ["./content/blog/**/*"],
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "a.storyblok.com",
        port: "",
      },
    ],
  },
  // Blog cover images are og:image files, not pages: keep them out of the index
  headers: async () => [
    {
      source: "/api/blog-cover/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
    {
      source: "/api/news-cover/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
    // Demo landings for prospects are not part of the site
    {
      source: "/demo/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
  ],
  redirects: () => {
    return [
      ...blogSlugRedirects(),
      // a typo'd case URL that still gets requests
      { source: "/projects/creating-apersonal-online-store-for-an-artist", destination: "/projects/creating-a-personal-online-store-for-an-artist", permanent: true },
      { source: "/en/projects/creating-apersonal-online-store-for-an-artist", destination: "/en/projects/creating-a-personal-online-store-for-an-artist", permanent: true },
      {
        source: "/ua",
        destination: "/uk",
        permanent: true,
      },
      // Chatbot service merged into AI Automation
      {
        source: "/services/chatbots-developing",
        destination: "/services/ai-automation",
        permanent: true,
      },
      {
        source: "/en/services/chatbots-developing",
        destination: "/en/services/ai-automation",
        permanent: true,
      },
      // Event websites are no longer offered as a service
      {
        source: "/services/event-websites",
        destination: "/services/company-websites",
        permanent: true,
      },
      {
        source: "/en/services/event-websites",
        destination: "/en/services/company-websites",
        permanent: true,
      },
      {
        source: "/en/ua",
        destination: "/en",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
