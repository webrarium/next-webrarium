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
      const s = String(second.text).replace(/^\s*[:—–-]?\s*/, "");
      return { ...p, content: [label, { ...second, text: s.charAt(0).toUpperCase() + s.slice(1) }, ...rest] };
    }),
  };
}

const plain = (n: any): string => (n?.text || "") + (n?.content || []).map(plain).join("");

/** Text split by headings (### Stage) → one card per stage, so the stages sit side by side. */
function stages(doc: any): any[] | null {
  // a stage title is a heading, or a short one-line paragraph without punctuation (EN texts use those)
  const isTitle = (n: any) => {
    const s = plain(n).trim();
    return n.type === "heading" || (n.type === "paragraph" && s.length > 0 && s.length <= 40 && !/[:.;,]/.test(s));
  };
  const items: any[] = (doc?.content || []).filter((n: any) => plain(n).trim());
  if (items.filter(isTitle).length < 2) return null;
  const groups: { title: string; body: any[] }[] = [];
  for (const n of items) {
    if (isTitle(n)) groups.push({ title: plain(n).trim(), body: [] });
    else if (groups.length) groups[groups.length - 1].body.push(n);
  }
  return groups;
}

/** "Label: text" in a plain paragraph → bold label + text */
function boldLabels(doc: any) {
  return {
    ...doc,
    content: (doc.content || []).map((p: any) => {
      const [first, ...rest] = p?.content || [];
      if (p?.type !== "paragraph" || first?.type !== "text" || first.marks?.length) return p;
      const m = String(first.text).match(/^([^:.]{2,40}):\s+(.*)$/s);
      if (!m) return p;
      return { ...p, content: [{ type: "text", text: m[1], marks: [{ type: "bold" }] }, { type: "text", text: " " + m[2].charAt(0).toUpperCase() + m[2].slice(1) }, ...rest] };
    }),
  };
}

export default function ProjectRealization({ blok, projectLink }: { blok: any, projectLink: any }) {
  return (
    <section {...storyblokEditable(blok)}>
      <div className="container">
        <h2>{blok.title}</h2>
        {stages(blok.text) ? (
          <div className={styles.stages}>
            {stages(blok.text)!.map((g, i) => (
              <div key={i} className={styles.stage}>
                <span className={styles.ch_num}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{g.title}</h3>
                <div className={styles.stage_body}>{render(tidySteps(boldLabels({ type: "doc", content: g.body })))}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.realization_txt}>{render(tidySteps(blok.text))}</div>
        )}
        <SiteButton link={projectLink} className={styles.site_btn_block} />
      </div>
    </section>
  );
}
