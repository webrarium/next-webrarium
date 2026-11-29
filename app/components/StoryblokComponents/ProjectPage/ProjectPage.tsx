import { storyblokEditable, StoryblokComponent } from "@storyblok/react/rsc";
import Image from "next/image";
import styles from "@/app/components/StoryblokComponents/ProjectPage/ProjectPage.module.css";
import Link from "next/link";
import { useParams } from "next/navigation";
import { stripEmoji } from "@/app/lib/strip-emoji";
import ToolIcons from "@/app/components/Blog/ToolIcons";
import { projectMeta } from "@/app/lib/project-meta";
import ProjectHeroPins from "./ProjectHeroPins";
import ProjectCta from "./ProjectCta";

// Storyblok asset URLs carry their size: /f/<space>/<w>x<h>/...
function assetSize(url: string): [number, number] {
  const m = url?.match(/\/(\d+)x(\d+)\//);
  return m ? [Number(m[1]), Number(m[2])] : [1600, 1000];
}

function hostOf(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export default function ProjectPage({ blok }: { blok: any }) {
  const params = useParams();
  const locale = String(params.locale || "uk");
  const slug = String(params.slug || "");
  const en = locale === "en";
  const { tools } = projectMeta(slug, locale);
  // CTA goes right before the FAQ; without one, before the "other projects" grid, else at the end
  const blocks: any[] = blok.blocks || [];
  let ctaAt = blocks.findIndex((b) => b.component === "service_faq");
  if (ctaAt < 0) ctaAt = blocks.findIndex((b) => b.component === "projects_grid");
  if (ctaAt < 0) ctaAt = blocks.length;
  const cover = blok.cover?.filename;
  const [w, h] = assetSize(cover);
  const siteUrl: string | undefined = blok.project_site_link?.url || blok.project_site_link?.cached_url || undefined;
  const host = hostOf(siteUrl);
  return (
    <main {...storyblokEditable(blok)} className={styles.project_page}>
      <section className={styles.project_hero_section}>
        <div className="container">
          <div className="breadcrumbs">
            <Link href={en ? "/en/projects" : "/projects"} className="bc_link">
              {en ? "projects" : "проєкти"}
            </Link>
            <span> / </span>
            <span className="bc_current">{stripEmoji(blok.title)}</span>
          </div>
          <div className={styles.hero_grid}>
            <div className={styles.project_hero}>
              <ProjectHeroPins slug={slug} locale={locale} />
              <h1 className={styles.title}>{stripEmoji(blok.title)}</h1>
              {blok.subtitle && <p className={styles.subtitle}>{stripEmoji(blok.subtitle)}</p>}
              <ToolIcons tools={tools} />
              <div className={styles.hero_ctas}>
                <a href="#contact" className={styles.cta_primary}>
                  {en ? "Discuss a project" : "Обговорити проєкт"}
                </a>
                {siteUrl && host && (
                  <a href={siteUrl} target="_blank" rel="noopener" className={styles.cta_secondary}>
                    {host} ↗
                  </a>
                )}
              </div>
            </div>
            {cover && (
              <figure className={styles.frame}>
                <div className={styles.frame_bar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  {host && <span>{host}</span>}
                </div>
                <Image
                  src={cover}
                  width={w}
                  height={h}
                  sizes="(max-width: 1000px) 100vw, 640px"
                  alt={blok.cover?.alt || blok.cover?.meta_data?.alt || stripEmoji(blok.title) || ""}
                  className={styles.project_cover}
                  priority
                />
              </figure>
            )}
          </div>
        </div>
      </section>
      {blocks.slice(0, ctaAt).map((nestedBlok: any) => (
        <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} projectLink={blok.project_site_link ?? null} />
      ))}
      <ProjectCta locale={locale} />
      {blocks.slice(ctaAt).map((nestedBlok: any) => (
        <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} projectLink={blok.project_site_link ?? null} />
      ))}
    </main>
  );
}
