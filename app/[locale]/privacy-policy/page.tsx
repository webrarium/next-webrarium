
import { alternates, defaultOgImage, ogLocale } from "@/app/lib/seo";
import StoryblokStory from "@storyblok/react/story";
import type { Metadata } from "next";

export async function generateMetadata({ params: { locale } }: any) {
  const pageSlug = "privacy-policy";
  const rawSeoData = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/${pageSlug}?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}`
  );
  const seoData = await rawSeoData.json();

  const Metadata: Metadata = {
    title: locale === "en" ? "Privacy Policy | Webrarium" : "Політика конфіденційності | Webrarium",
    description: locale === "en" ? "How Webrarium collects, uses and protects the personal data you leave on our website: request forms, analytics, cookies and your rights over your data." : "Як Webrarium збирає, використовує та захищає персональні дані, які ви залишаєте на сайті: форми заявок, аналітика, cookies і ваші права щодо даних.",
    openGraph: {
      ...ogLocale(locale),
      images:
        defaultOgImage(locale),
    },
    alternates: alternates("/privacy-policy", locale),
  };
  return Metadata;
}

export default async function PrivacyPolicyPage({ params: { locale } }: any) {
  const { data } = await fetchData(locale);

  return <StoryblokStory story={data.story} />;
}

async function fetchData(locale: string) {
  let sbParams: {
    version: "published" | "draft";
    language: any;
  } = { version: "published", language: locale };

  const res = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/privacy-policy?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}`,
    { next: { revalidate: 600 } }
  );
  const data = await res.json();
  return { data };
}
