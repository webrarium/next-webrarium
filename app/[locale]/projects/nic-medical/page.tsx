import type { Metadata } from "next";
import { Fragment } from "react";
import { breadcrumbLd, ldJson } from "@/app/lib/seo";
import { BASEURL } from "@/app/lib/constances";
import Image from "next/image";
import Link from "next/link";
import GlobalContacts from "@/app/components/GlobalContacts";
import styles from "@/app/components/StoryblokComponents/ProjectPage/ProjectPage.module.css";
import c from "./case.module.css";
import ToolIcons from "@/app/components/Blog/ToolIcons";
import { projectMeta } from "@/app/lib/project-meta";
import ProjectHeroPins from "@/app/components/StoryblokComponents/ProjectPage/ProjectHeroPins";
import SiteButton from "@/app/components/StoryblokComponents/ProjectPage/SiteButton";
import ProjectCta from "@/app/components/StoryblokComponents/ProjectPage/ProjectCta";
import { EN, UK } from "./content";

/**
 * Nic Medical case study (Ukrainian and English). Public: indexed, in the projects list,
 * the sitemap and llms.txt; includes the narrated demo video (fictional data).
 */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "uk" }, { locale: "en" }];
}

const M = "/cases/nic-medical";
const ogImg = (locale: string) => (locale === "en" ? "/og/og-nic-medical-en-v2.jpg" : "/og/og-nic-medical-v2.jpg");
const text = (locale: string) => (locale === "en" ? EN : UK);
const PUBLISHED = "2026-12-03";
const MODIFIED = "2026-12-06";

export function generateMetadata({ params: { locale } }: { params: { locale: string } }): Metadata {
  const en = locale === "en";
  const T = text(locale);
  const path = `${en ? "/en" : ""}/projects/nic-medical`;
  const og = { url: ogImg(locale), width: 1200, height: 630, alt: T.ogAlt };
  return {
    title: `${T.title} | Webrarium`,
    description: T.metaDescription,
    alternates: { canonical: path, languages: { uk: "/projects/nic-medical", en: "/en/projects/nic-medical", "x-default": "/projects/nic-medical" } },
    openGraph: { type: "article", url: path, siteName: "Webrarium", locale: en ? "en_US" : "uk_UA", title: T.ogTitle, description: T.metaDescription, images: [og] },
    twitter: { card: "summary_large_image", title: T.ogTitle, description: T.metaDescription, images: [og] },
    robots: { index: true, follow: true },
  };
}

/** "**bold**" markers to <strong> */
function rich(s: string) {
  return s.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>
  );
}
const Paras = ({ items }: { items: string[] }) => (
  <>
    {items.map((p, i) => (
      <p key={i}>{rich(p)}</p>
    ))}
  </>
);

function Video({ src, poster, phone, caption }: { src: string; poster: string; phone?: boolean; caption?: string }) {
  return (
    <figure className={`${c.media} ${phone ? c.phone : c.wide}`}>
      <video src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" />
      {caption && <figcaption className={c.caption}>{caption}</figcaption>}
    </figure>
  );
}

function Shot({ src, w, h, alt, caption, phone }: { src: string; w: number; h: number; alt: string; caption?: string; phone?: boolean }) {
  return (
    <figure className={`${c.media} ${phone ? c.phone : c.wide}`}>
      <Image src={src} width={w} height={h} alt={alt} sizes="(max-width: 1200px) 100vw, 1200px" />
      {caption && <figcaption className={c.caption}>{caption}</figcaption>}
    </figure>
  );
}

export default function NicMedicalCase({ params: { locale } }: { params: { locale: string } }) {
  const en = locale === "en";
  const T = text(locale);
  const pre = en ? "/en" : "";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson([
          breadcrumbLd([{ name: T.crumbs.home, path: "/" }, { name: T.crumbs.projects, path: "/projects" }, { name: T.title, path: "/projects/nic-medical" }], locale),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: T.title,
            description: T.subtitle,
            image: [`${BASEURL}${ogImg(locale)}`],
            url: `${BASEURL}${pre}/projects/nic-medical`,
            mainEntityOfPage: `${BASEURL}${pre}/projects/nic-medical`,
            inLanguage: en ? "en" : "uk",
            articleSection: T.crumbs.section,
            keywords: T.keywords,
            datePublished: PUBLISHED,
            dateModified: MODIFIED,
            about: { "@type": "MedicalClinic", name: en ? "Nic Medical" : "Нік Медікал", url: "https://nic-medical.ua" },
            video: { "@id": `${BASEURL}${pre}/projects/nic-medical#demo` },
            author: { "@type": "Organization", name: "Webrarium", url: BASEURL },
            publisher: { "@type": "Organization", name: "Webrarium", url: BASEURL, logo: `${BASEURL}/logo-512.png` },
          },
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "@id": `${BASEURL}${pre}/projects/nic-medical#demo`,
            name: T.demoName,
            description: T.demoDesc,
            thumbnailUrl: [`${BASEURL}${M}/demo-poster.jpg`],
            contentUrl: `${BASEURL}${M}/demo.mp4`,
            embedUrl: `${BASEURL}${pre}/projects/nic-medical#demo`,
            uploadDate: "2026-12-04T16:00:00+02:00",
            duration: "PT3M47S",
            inLanguage: "uk",
            width: 1280,
            height: 720,
            publisher: { "@type": "Organization", name: "Webrarium", url: BASEURL, logo: { "@type": "ImageObject", url: `${BASEURL}/logo-512.png` } },
          },
        ])}
      />
      <main className={styles.project_page}>
        <section className={styles.project_hero_section}>
          <div className="container">
            <div className="breadcrumbs">
              <Link href={`${pre}/projects`} className="bc_link">{T.crumbs.projectsLower}</Link>
              <span> / </span>
              <span className="bc_current">{T.crumbs.current}</span>
            </div>
            <div className={styles.hero_grid}>
              <div className={styles.project_hero}>
                <ProjectHeroPins slug="nic-medical" locale={locale} />
                <h1 className={styles.title}>{T.title}</h1>
                <p className={styles.subtitle}>{T.subtitle}</p>
                <ToolIcons tools={projectMeta("nic-medical", locale).tools} />
                <div className={styles.hero_ctas}>
                  <a href="#contact" className={styles.cta_primary}>{T.discuss}</a>
                  <SiteButton link={{ url: "https://nic-medical.ua" }} />
                </div>
              </div>
              <figure className={styles.frame}>
                <div className={styles.frame_bar} aria-hidden="true"><i /><i /><i /><span>nic-medical.ua/wp-admin</span></div>
                <video className={styles.project_cover} src={`${M}/crm-demo.mp4`} poster={`${M}/crm-demo-poster.jpg`} autoPlay muted loop playsInline preload="metadata" aria-label={T.heroVideo} />
              </figure>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.contextH}</h2>
            <Paras items={T.context} />
          </div>
        </section>

        <section id="demo">
          <div className="container">
            <h2>{T.demoH}</h2>
            <Paras items={T.demo} />
            <figure className={`${c.media} ${c.wide}`}>
              <video src={`${M}/demo.mp4`} poster={`${M}/demo-poster.jpg`} controls playsInline preload="none" aria-label={T.demoName} />
            </figure>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.challenge_instruments_wrp}>
              <div className={styles.c_i_item}>
                <h3>{T.challengesH}</h3>
                {T.challenges.map(([label, txt]) => (
                  <Fragment key={label}>
                    <p className={c.label}>{label}</p>
                    <p>{txt}</p>
                  </Fragment>
                ))}
              </div>
              <div className={styles.c_i_item}>
                <h3>{T.toolsH}</h3>
                <p>{T.tools}</p>
                <div className={c.tags}>
                  {["WordPress", "PHP", "MySQL", "REST API", "PWA", "Telegram Bot API", "Viber", "Google Calendar", "Google Maps", "GA4"].map((t) => (
                    <span key={t} className={c.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.bookingH}</h2>
            <Paras items={T.booking} />
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.crmH}</h2>
            <Paras items={T.crm} />
            <Video src={`${M}/crm-demo.mp4`} poster={`${M}/crm-demo-poster.jpg`} caption={T.crmCaption} />
          </div>
        </section>

        <section>
          <div className="container">
            <div className={c.split}>
              <div>
                <h2>{T.appH}</h2>
                <Paras items={T.app} />
              </div>
              <Video src={`${M}/doctor-app-demo.mp4`} poster={`${M}/app-demo-poster.jpg`} phone />
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.remindH}</h2>
            <Paras items={T.remind} />
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.baseH}</h2>
            <Paras items={T.base} />
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.pricesH}</h2>
            <Paras items={T.prices} />
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.analyticsH}</h2>
            <Paras items={T.analytics} />
            <Shot src={`${M}/analytics-demo.jpg`} w={1600} h={800} alt={T.analyticsAlt} />
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.securityH}</h2>
            <Paras items={T.security} />
          </div>
        </section>

        <section>
          <div className="container">
            <h2>{T.resultsH}</h2>
            <div className={styles.project_results_grid}>
              {T.results.map(([big, txt]) => (
                <div key={big} className={styles.projects_results_card}>
                  <span className={c.big}>{big}</span>
                  <p className={styles.results_txt}>{txt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <ProjectCta locale={locale} />
      </main>
      <GlobalContacts locale={locale} />
    </>
  );
}
