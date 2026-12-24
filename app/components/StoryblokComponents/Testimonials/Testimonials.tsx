import { useState } from "react";
import { useParams } from "next/navigation";
import { storyblokEditable, StoryblokComponent } from "@storyblok/react/rsc";
import styles from "./Testimonials.module.css";

const SHOWN = 3;
// Reviews that speak about results go first (matched by the photo file name)
const FIRST = ["mykola-taborovets", "julia", "taras"];
const rank = (card: any) => {
  const i = FIRST.findIndex((f) => String(card?.ava?.filename || "").includes(`/${f}.`));
  return i < 0 ? FIRST.length : i;
};

export default function Testimonials({ blok }: { blok: any }) {
  const en = useParams()?.locale === "en";
  const [all, setAll] = useState(false);
  const cards: any[] = [...blok.testimonials].sort((a, b) => rank(a) - rank(b));
  const more = cards.length - SHOWN;
  return (
    <section {...storyblokEditable(blok)}>
      <div className="container">
        <h2>{blok.title}</h2>
        <div className={`${styles.testimonials_wrp} ${more > 0 && !all ? styles.short : ""}`}>
          {cards.map((card: any) => (
            <StoryblokComponent blok={card} key={card._uid} />
          ))}
        </div>
        {more > 0 && !all ? (
          <button type="button" className={styles.more} onClick={() => setAll(true)}>
            {en ? `Show ${more} more reviews` : `Показати ще ${more} відгуки`}
          </button>
        ) : null}
      </div>
    </section>
  );
}
