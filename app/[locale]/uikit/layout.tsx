import type { Metadata } from "next";
import type { ReactNode } from "react";
import { alternates, defaultOgImage, ogLocale } from "@/app/lib/seo";

/** Metadata for the public UI/UX kit page (the page itself is a client component). */
export function generateMetadata({ params: { locale } }: { params: { locale: string } }): Metadata {
  const en = locale === "en";
  const title = en ? "UI/UX Kit and Brand Guidelines | Webrarium" : "UI/UX Kit і брендбук Webrarium";
  const description = en
    ? "Webrarium brand guidelines: logos for light and dark backgrounds, compact marks, colours, typography and UI components. Download the logo pack."
    : "Брендбук Webrarium: логотипи для світлого й темного фону, компактні знаки, кольори, шрифти та UI-компоненти. Завантажте архів логотипів.";
  return {
    title,
    description,
    alternates: alternates("/uikit", locale),
    openGraph: { ...ogLocale(locale), title, description, url: en ? "/en/uikit" : "/uikit", images: defaultOgImage(locale) },
    robots: { index: true, follow: true },
  };
}

export default function UiKitLayout({ children }: { children: ReactNode }) {
  return children;
}
