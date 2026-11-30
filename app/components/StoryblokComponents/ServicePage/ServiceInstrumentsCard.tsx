import { storyblokEditable } from "@storyblok/react/rsc";
import { render } from "storyblok-rich-text-react-renderer";
import styles from "./ServicePage.module.css";

export default function ServiceInstrumentsCard({ blok }: { blok: any }) {
  return (
    <div
      {...storyblokEditable(blok)}
      className={styles.service_instruments_card}
    >
      <div>
        <h3>{blok.title}</h3>
        <div className={styles.instruments_list}>
          {render(blok.instruments_list)}
        </div>
      </div>
      <div className={styles.instruments_logos}>
        {blok.instruments_logos.map((logo: any) => (
          <div className={styles.instruments_logo_wrp} key={logo.filename}>
            {String(logo.filename).startsWith("/logos/tools/") ? (
              // single-colour brand marks (Simple Icons): tint with the text colour so they work on any theme
              <span
                role="img"
                aria-label={logo.alt || logoName(logo.filename)}
                className={styles.instruments_mono}
                style={{ WebkitMaskImage: `url(${logo.filename})`, maskImage: `url(${logo.filename})` }}
              />
            ) : (
              <img src={logo.filename} alt={logo.alt || logoName(logo.filename)} height={55} loading="lazy" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// "…/f29328c999/react_logo.svg" → "react"
function logoName(filename: string = ""): string {
  const base = filename.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") || "";
  return base.replace(/[_-]?(logo|logotype|elephant)$/i, "").replace(/[_-]+/g, " ").trim();
}
