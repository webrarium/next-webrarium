import { storyblokEditable, getStoryblokApi } from "@storyblok/react/rsc";
import styles from "@/app/components/StoryblokComponents/Projects/Projects.module.css";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CASE_METRICS, CASES } from "@/app/content/project-cases";

export default function ProjectsGrid({ blok }: { blok: any }) {
  const [resolvedBlok, setResolvedBlok] = useState(blok);
  const { locale } = useParams();

  useEffect(() => {
    const fetchResolvedData = async () => {
      const storyblokApi = getStoryblokApi();

      // Case: projects_list contains UUID strings (inline on service/project pages)
      if (blok.projects_list?.length && typeof blok.projects_list[0] === "string") {
        const { data } = await storyblokApi.get("cdn/stories", {
          version: "published",
          by_uuids: blok.projects_list.join(","),
          language: locale?.toString() || "uk",
        });
        setResolvedBlok({ ...blok, projects_list: data.stories });
        return;
      }

      // Case: no projects_list — fetch the grid story by slug
      if (blok.slug) {
        const { data } = await storyblokApi.get(`cdn/stories/${blok.slug}`, {
          version: "published",
          resolve_relations: ["projects_grid.projects_list"],
        });
        setResolvedBlok(data.story.content);
      }
    };

    const needsFetch =
      !blok.projects_list ||
      (blok.projects_list.length > 0 && typeof blok.projects_list[0] === "string");

    if (needsFetch) {
      fetchResolvedData();
    }
  }, [blok]);

  if (!resolvedBlok || !resolvedBlok.projects_list) {
    return <div>Loading...</div>;
  }
  return (
    <section {...storyblokEditable(resolvedBlok)}>
      <div className="container">
        {resolvedBlok.title ? <h2>{resolvedBlok.title}</h2> : null}
        <div className={`${styles.projects_wrp} ${resolvedBlok.home ? styles.home : ""}`}>
          {resolvedBlok.projects_list.map((project: any) => (
            <ProjectCard
              blok={project}
              key={project.id}
              btntxt={resolvedBlok.button_txt}
              btn2txt={resolvedBlok.button2_txt}
            />
          ))}
        </div>
        {resolvedBlok.home ? (
          <Link href={locale === "en" ? "/en/projects" : "/projects"} className={styles.all}>
            {locale === "en" ? "All projects →" : "Усі проєкти →"}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  blok,
  btntxt,
  btn2txt,
}: {
  blok: any;
  btntxt: string;
  btn2txt: string;
}) {
  const projectLink = `/${blok.full_slug}`;
  const projectSiteLink = blok.content?.project_site_link ?? null;
  const { locale } = useParams();
  // a case with a hand-made hero picture uses it on cards too
  const slug = String(blok.slug || blok.full_slug || "").split("/").pop() || "";
  const metric = CASE_METRICS[slug];
  const caseCover = CASES[slug]?.cover;
  if (caseCover) {
    blok = {
      ...blok,
      content: { ...blok.content, cover: { filename: caseCover.src, alt: locale === "en" ? caseCover.alt.en : caseCover.alt.uk } },
    };
  }

  return (
    <div className={styles.project_card}>
      {blok.content?.cover_video ? (
        // a case with a screencast: the card cover plays it silently in a loop
        <video
          className={styles.bg}
          src={blok.content.cover_video}
          poster={blok.content.cover?.filename}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={blok.content.cover?.alt || ""}
          style={{ objectFit: "cover", objectPosition: "top center" }}
        />
      ) : blok.content?.cover?.filename && stripCover(blok.content.cover.filename) ? (
        // cover is a narrow photo pasted on a flat background: show the photo centred,
        // fade its edges into the background colour so the seams don't show
        <div className={styles.bg} style={{ background: stripCover(blok.content.cover.filename)!.bg }}>
          <Image
            src={blok.content.cover.filename}
            alt={blok.content.cover.alt || ""}
            width={1200}
            height={630}
            sizes="(max-width: 768px) 200vw, 100vw"
            className={styles.strip_img}
            style={{
              WebkitMaskImage: stripCover(blok.content.cover.filename)!.mask,
              maskImage: stripCover(blok.content.cover.filename)!.mask,
            }}
          />
        </div>
      ) : blok.content?.cover?.filename ? (
        <Image
          src={blok.content.cover.filename}
          alt={blok.content.cover.alt || ""}
          className={styles.bg}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      ) : null}
      <div className={styles.pc_content}>
        {metric ? <p className={styles.metric}>{locale === "en" ? metric.en : metric.uk}</p> : null}
        <h3>
          <Link href={projectLink} className={styles.cover_link}>
            {blok.content?.title}
          </Link>
        </h3>
        <div className={styles.description}>{blok.content?.description}</div>
        <div className={styles.pc_btns_wrp}>
          <span className={styles.go} aria-hidden>
            {btntxt} →
          </span>
          {projectSiteLink?.url && projectSiteLink.url !== "" ? (
            <Link
              href={projectSiteLink.url}
              className={styles.site}
              target="_blank"
              rel="noopener"
            >
              {btn2txt} ↗
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// Covers that are a narrow photo strip on a flat background (x-range in % of width)
const STRIP_COVERS: Record<string, { bg: string; from: number; to: number }> = {
  "development-of-an-online-store-for-a-jewelry-brand.webp": { bg: "rgb(195,205,209)", from: 32.4, to: 67.5 },
};
function stripCover(filename: string) {
  const key = Object.keys(STRIP_COVERS).find((k) => filename.endsWith(k));
  if (!key) return null;
  const { bg, from, to } = STRIP_COVERS[key];
  const f = 3; // fade width, %
  return {
    bg,
    mask: `linear-gradient(to right, transparent ${from}%, #000 ${from + f}%, #000 ${to - f}%, transparent ${to}%)`,
  };
}
