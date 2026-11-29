import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./ProjectPage.module.css";
import { render } from "storyblok-rich-text-react-renderer";
import SiteButton from "./SiteButton";

/** "**Label:** text" paragraphs → "**Label**" + "Text": the step card shows the label as its heading. */
function tidySteps(doc: any) {
  if (!doc || typeof doc !== "object" || !Array.isArray(doc.content)) return doc;
  return {
    ...doc,
    content: doc.content.map((p: any) => {
      const [first, second, ...rest] = p?.content || [];
      if (p?.type !== "paragraph" || first?.type !== "text" || !first.marks?.some((m: any) => m.type === "bold")) return p;
      const label = { ...first, text: String(first.text).replace(/\s*:\s*$/, "") };
      if (second?.type !== "text") return { ...p, content: [label, ...(second ? [second] : []), ...rest] };
      const s = String(second.text).replace(/^\s+/, "");
      return { ...p, content: [label, { ...second, text: s.charAt(0).toUpperCase() + s.slice(1) }, ...rest] };
    }),
  };
}

export default function ProjectRealization({ blok, projectLink }: { blok: any, projectLink: any }) {
  return (
    <section {...storyblokEditable(blok)}>
      <div className="container">
        <h2>{blok.title}</h2>
        <div className={styles.realization_txt}>{render(tidySteps(blok.text))}</div>
        <SiteButton link={projectLink} className={styles.site_btn_block} />
      </div>
    </section>
  );
}
