import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./ProjectPage.module.css";
import Odometer from "@/app/components/Odometer/Odometer";

export default function ProjectResultsCard({ blok }: { blok: any }) {
  return (
    <div {...storyblokEditable(blok)} className={styles.projects_results_card}>
      <h3>{/\d/.test(blok.title || "") && blok.title.length <= 8 ? <Odometer value={blok.title} /> : blok.title}</h3>
      <p className={styles.results_txt}>{blok.text}</p>
    </div>
  );
}
