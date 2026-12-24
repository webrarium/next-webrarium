import { storyblokEditable, getStoryblokApi } from "@storyblok/react/rsc";
import Link from "next/link";
import { render } from "storyblok-rich-text-react-renderer";
import styles from "@/app/components/StoryblokComponents/Services/Services.module.css";
import { useEffect, useState } from "react";
import { SERVICE_CARDS } from "@/app/content/service-cards";
import { TOOLS } from "@/app/lib/blog-tools";
import { PRICES } from "@/app/content/prices";
import { useParams } from "next/navigation";

export default function ServicesGrid({ blok }: { blok: any }) {
  const [resolvedBlok, setResolvedBlok] = useState(blok);
  const { locale } = useParams();

  useEffect(() => {
    const fetchResolvedData = async () => {
      const storyblokApi = getStoryblokApi();
      const { data } = await storyblokApi.get(`cdn/stories/${blok.slug}`, {
        version: "published",
        resolve_relations: ["services_grid.services_list"],
        language: locale.toString() || "uk",
      });

      setResolvedBlok(data.story.content);
    };

    if (!blok.services_list) {
      fetchResolvedData();
    }
  }, [blok]);

  if (!resolvedBlok || !resolvedBlok.services_list) {
    return <div>Loading...</div>;
  }
  return (
    <section {...storyblokEditable(resolvedBlok)}>
      <div className="container">
        {resolvedBlok.title ? <h2>{resolvedBlok.title}</h2> : null}
        <div className={styles.service_grid}>
          {resolvedBlok.services_list.map((service: any, i: number) => (
            <ServiceCard blok={service} key={service.id} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ blok, index }: { blok: any; index: number }) {
  const { locale } = useParams();
  const en = locale === "en";
  const slug = String(blok.full_slug || "").split("/").filter(Boolean).pop() || "";
  const card = SERVICE_CARDS[slug];
  const tools = (card?.tools || []).map((k) => TOOLS[k]).filter(Boolean);
  const price = PRICES[slug] && (en ? PRICES[slug].en : PRICES[slug].uk).split(" · ")[0];
  return (
    <Link href={`/${blok.full_slug}`} className={styles.service_link}>
      <div className={styles.service_card}>
        <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
        <h3>{card ? (en ? card.title.en : card.title.uk) : blok.content.title}</h3>
        <div className={styles.description}>
          {card ? <p>{en ? card.text.en : card.text.uk}</p> : render(blok.content.description)}
        </div>
        {price ? <p className={styles.price}>{price}</p> : null}
        <div className={styles.foot}>
          <span className={styles.tools}>
            {tools.map((tool) => (
              <span key={tool.key} title={tool.name} className={styles.tool} style={{ WebkitMaskImage: `url(${tool.file})`, maskImage: `url(${tool.file})` }} aria-hidden />
            ))}
          </span>
          <span className={styles.more}>{en ? "Learn more" : "Детальніше"} →</span>
        </div>
      </div>
    </Link>
  );
}
