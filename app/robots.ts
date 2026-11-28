import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/uikit", "/en/uikit"],
      },
      {
        // Do not let Russian search engines crawl the site.
        userAgent: ["Yandex", "YandexBot", "Mail.RU_Bot", "StackRambler"],
        disallow: "/",
      },
    ],
    sitemap: "https://webrarium.com/sitemap.xml",
  };
}
