import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./ProjectPage.module.css";
import { render } from "storyblok-rich-text-react-renderer";
import { useParams } from "next/navigation";
import { CASES, TOOL_ICON } from "@/app/content/project-cases";
import { TOOLS } from "@/app/lib/blog-tools";
import { stripEmoji } from "@/app/lib/strip-emoji";

export default function ProjectChallengeInstruments({ blok }: { blok: any }) {
  const params = useParams();
  const slug = String(params.slug || "");
  const en = params.locale === "en";
  const data = CASES[slug];

  if (!data) {
    return (
      <section {...storyblokEditable(blok)} className={styles.follow_section}>
        <div className="container">
          <div className={styles.challenge_instruments_wrp}>
            <div className={styles.c_i_item}>
              <h3>{blok.challenge_title}</h3>
              {render(blok.challenge_txt)}
            </div>
            <div className={styles.c_i_item}>
              <h3>{blok.instruments_title}</h3>
              {render(blok.instruments_txt)}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const L = (p: { uk: string; en: string }) => (en ? p.en : p.uk);
  const chTitle = stripEmoji(blok.challenge_title) || (en ? "Challenges" : "Виклики");
  const toolsTitle = (stripEmoji(blok.instruments_title) || (en ? "What we used" : "Що використовували")).replace(/\?$/, "");
  return (
    <section {...storyblokEditable(blok)} className={styles.follow_section}>
      <div className="container">
        <div className={`${styles.ci} ${data.tools.length ? "" : styles.ci_full}`}>
          <div>
            <h3 className={styles.ci_title}>{chTitle}</h3>
            <ol className={styles.ch_list}>
              {data.challenges.map((ch, i) => (
                <li key={i} className={styles.ch_card}>
                  <span className={styles.ch_num}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h4>{L(ch.title)}</h4>
                    <p>{L(ch.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {data.tools.length > 0 && (
            <div>
              <h3 className={styles.ci_title}>{toolsTitle}</h3>
              <div className={styles.tools_card}>
              <ul className={styles.tool_pins}>
                {data.tools.map((name) => {
                  const icon = TOOL_ICON[name] && TOOLS[TOOL_ICON[name]];
                  return (
                    <li key={name} className={styles.tool_pin}>
                      {icon ? (
                        <span className={styles.tool_pin_icon} style={{ WebkitMaskImage: `url(${icon.file})`, maskImage: `url(${icon.file})` }} aria-hidden />
                      ) : (
                        <span className={styles.tool_pin_dot} aria-hidden />
                      )}
                      {name}
                    </li>
                  );
                })}
              </ul>
              {data.toolsNote && <p className={styles.tools_note}>{L(data.toolsNote)}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
