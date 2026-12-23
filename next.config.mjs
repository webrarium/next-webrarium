/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // files read with fs at request time (blog Markdown + fonts for cover images)
    outputFileTracingIncludes: {
      "/api/blog-cover/[slug]": ["./content/blog/**/*", "./public/fonts/**/*", "./public/logos/tools/**/*"],
      "/api/blog-cover/en/[slug]": ["./content/blog/**/*", "./public/fonts/**/*", "./public/logos/tools/**/*"],
      "/[locale]/blog/**": ["./content/blog/**/*"],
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
  ],
  redirects: () => {
    return [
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
