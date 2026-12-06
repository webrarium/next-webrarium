import { storyblokEditable, getStoryblokApi } from "@storyblok/react/rsc";
import styles from "@/app/components/StoryblokComponents/Projects/Projects.module.css";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { CASES } from "@/app/content/project-cases";
import { projectMeta, projectHighlight } from "@/app/lib/project-meta";
import Odometer from "@/app/components/Odometer/Odometer";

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
        <WorkIndex
          projects={resolvedBlok.projects_list}
          btn2txt={resolvedBlok.button2_txt}
        />
      </div>
    </section>
  );
}

type Row = {
  key: string;
  href: string;
  title: string;
  cats: string;
  cover: { src: string; alt: string } | null;
  site: string | null;
  hl: { value: string; label: string } | null;
};

function toRow(blok: any, locale: string): Row {
  const slug = String(blok.slug || blok.full_slug || "").split("/").pop() || "";
  // a case with a hand-made hero picture uses it in the list too
  const caseCover = CASES[slug]?.cover;
  const cover = caseCover
    ? { src: caseCover.src, alt: locale === "en" ? caseCover.alt.en : caseCover.alt.uk }
    : blok.content?.cover?.filename
    ? { src: blok.content.cover.filename, alt: blok.content.cover.alt || "" }
    : null;
  const site = blok.content?.project_site_link?.url || null;
  return {
    key: String(blok.uuid || blok.id || slug),
    href: `/${blok.full_slug}`,
    title: blok.content?.title || blok.name || "",
    cats: projectMeta(slug, locale).cats.map((c) => c.name).join(" · "),
    cover,
    site,
    hl: projectHighlight(slug, locale),
  };
}

// Projects as a work index: one row per case; on desktop a preview of the case
// follows the cursor, on touch screens the preview sits inside the row.
function WorkIndex({ projects, btn2txt }: { projects: any[]; btn2txt: string }) {
  const { locale } = useParams();
  const l = locale === "en" ? "en" : "uk";
  const rows = projects.map((p) => toRow(p, l));
  const pv = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  // preview images load on the first hover, not with the page
  const [armed, setArmed] = useState(false);
  const pos = useRef({ tx: 0, ty: 0, x: 0, y: 0, raf: 0, on: false });

  useEffect(() => () => cancelAnimationFrame(pos.current.raf), []);

  const loop = () => {
    const p = pos.current;
    const el = pv.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const k = reduce ? 1 : 0.14;
    const dx = p.tx - p.x;
    p.x += dx * k;
    p.y += (p.ty - p.y) * k;
    const rot = reduce ? 0 : Math.max(-10, Math.min(10, dx * 0.05));
    el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) rotate(${rot}deg) scale(${p.on ? 1 : 0.6})`;
    p.raf = p.on || Math.abs(dx) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  const show = (i: number) => {
    setActive(i);
    setArmed(true);
    pos.current.on = true;
    if (!pos.current.raf) pos.current.raf = requestAnimationFrame(loop);
  };
  const hide = () => {
    setActive(null);
    pos.current.on = false;
  };

  return (
    <>
      <ul
        className={styles.index}
        onPointerMove={(e) => {
          const p = pos.current;
          p.tx = e.clientX + 240; // preview sits to the right of the cursor, not over the title
          p.ty = e.clientY;
          if (!p.on) {
            p.x = p.tx;
            p.y = p.ty;
          }
        }}
        onPointerLeave={hide}
      >
        {rows.map((r, i) => (
          <li key={r.key} className={styles.row}>
            <Link
              href={r.href}
              className={styles.main}
              onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
            >
              <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.t}>{r.title}</span>
              <span className={styles.cats}>{r.cats}</span>
              <span className={styles.res}>
                {r.hl ? (
                  <>
                    <strong>
                      <Odometer value={r.hl.value} />
                    </strong>
                    <small>{r.hl.label}</small>
                  </>
                ) : (
                  <span className={styles.arrow} aria-hidden>
                    →
                  </span>
                )}
              </span>
              {r.cover ? (
                <span className={styles.thumb}>
                  <Image src={r.cover.src} alt="" fill sizes="(max-width: 760px) 92vw, 1px" style={{ objectFit: "cover" }} />
                </span>
              ) : null}
            </Link>
            <span className={styles.site_slot}>
              {r.site ? (
                <Link href={r.site} target="_blank" rel="noopener" className={styles.site}>
                  {btn2txt} ↗
                </Link>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
      <div ref={pv} className={`${styles.pv} ${active !== null && rows[active]?.cover ? styles.pv_on : ""}`} aria-hidden>
        {rows.map((r, i) =>
          armed && r.cover ? (
            <div key={r.key} className={`${styles.card} ${active === i ? styles.card_on : ""}`}>
              <Image src={r.cover.src} alt="" fill sizes="400px" style={{ objectFit: "cover" }} />
            </div>
          ) : null
        )}
      </div>
    </>
  );
}
