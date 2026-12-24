
import { alternates, defaultOgImage, ogLocale } from "@/app/lib/seo";
import StoryblokStory from "@storyblok/react/story";
import type { Metadata } from "next";
import styles from "@/app/components/StoryblokComponents/PrivacyPolicy/PrivacyPolicy.module.css";
import { EMAIL } from "@/app/lib/email";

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

  return (
    <>
      <StoryblokStory story={data.story} />
      <NewsletterPolicy en={locale === "en"} />
    </>
  );
}

/** The policy text lives in Storyblok; this part covers the news email (app/lib/newsletter.ts). */
function NewsletterPolicy({ en }: { en: boolean }) {
  return (
    <section className="container">
      <div className={styles.content}>
        <h2>{en ? "News by email" : "Розсилка новин"}</h2>
        <p>
          {en
            ? "If you subscribe to the news, we store your email address and the language you chose, and use them only to send the news. You get on the list only after you confirm the address from an email. We keep the list in our own database (Neon) and in Resend, the service that sends our emails."
            : "Якщо ви підписалися на новини, ми зберігаємо вашу електронну адресу й обрану мову та використовуємо їх лише для розсилки новин. До списку ви потрапляєте тільки після підтвердження адреси з листа. Список зберігається в нашій базі даних (Neon) і в Resend, сервісі, через який ми надсилаємо листи."}
        </p>
        <br />
        <p>
          {en
            ? "Every issue has an unsubscribe link. To have your address deleted completely, write to "
            : "У кожному випуску є посилання для відписки. Щоб ми повністю видалили вашу адресу, напишіть на "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    </section>
  );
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
