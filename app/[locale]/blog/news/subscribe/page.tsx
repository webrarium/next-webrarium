import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ConfirmSubscribe from "@/app/components/Blog/ConfirmSubscribe";
import styles from "@/app/components/Blog/Blog.module.css";
import { asLocale } from "@/app/lib/blog";

export const dynamic = "force-dynamic";
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return {
    title: params.locale === "en" ? "Subscription | Webrarium" : "Підписка | Webrarium",
    robots: { index: false, follow: false },
    referrer: "no-referrer",
  };
}

export default function SubscribePage({ params, searchParams }: { params: { locale: string }; searchParams: { t?: string | string[] } }) {
  const locale = asLocale(params.locale);
  if (!locale) notFound();
  return (
    <main className="container">
      <div className={styles.wrp}>
        <ConfirmSubscribe locale={locale} token={typeof searchParams.t === "string" ? searchParams.t : ""} />
      </div>
    </main>
  );
}
