import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/components/Header/Header";
import Footer from "@/app/components/Footer/Footer";
import { storyblokInit, apiPlugin } from "@storyblok/react/rsc";
import StoryblokProvider from "@/app/components/StoryblokComponents/StoryblokProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import RateProvider from "@/app/components/Rate";
import { nbuRate } from "@/app/components/PromoPrice/promo";
import FloatingActions from "@/app/components/FloatingActions";
import { Analytics } from "@vercel/analytics/react";
import { i18nConfig } from "@/i18nConfig";
import { defaultOgImages, HOME_META, ldJson, ogLocale, organizationLd } from "@/app/lib/seo";

type PageParams = {
  locale: string;
};

storyblokInit({
  accessToken: process.env.STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
});

export async function generateMetadata({
  params: { locale },
}: {
  params: PageParams;
}): Promise<Metadata> {
  const en = locale === "en";
  const image = defaultOgImages(locale);
  return {
    metadataBase: new URL("https://webrarium.com"),
    title: en ? HOME_META.en.title : HOME_META.uk.title,
    description: en ? HOME_META.en.description : HOME_META.uk.description,
    openGraph: { siteName: "Webrarium", type: "website", images: image, ...ogLocale(locale) },
    twitter: { card: "summary_large_image", images: image },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateStaticParams(): Promise<PageParams[]> {
  return i18nConfig.locales.map((locale) => ({ locale }));
}
export const revalidate = 600;

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: PageParams;
}) {
  const rate = await nbuRate();
  return (
    <StoryblokProvider>
      <html lang={locale}>
        <head>
          <link rel="preload" href="/fonts/CraftworkGrotesk-Regular.woff" as="font" type="font/woff" crossOrigin="anonymous" />
          <link rel="preload" href="/fonts/CraftworkGrotesk-Bold.woff" as="font" type="font/woff" crossOrigin="anonymous" />
        </head>
        <body>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={ldJson(organizationLd(locale))}
          />
          <FloatingActions />
          <Header locale={locale} />
          <RateProvider rate={rate}>{children}</RateProvider>
          <Footer locale={locale} />
          <SpeedInsights />
          <Analytics />
        </body>
        <GoogleAnalytics gaId="G-J8ZW4RCXNG" />
      </html>
    </StoryblokProvider>
  );
}
