"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AskWidget from "./Ask/AskWidget";
import CalBlock from "./CalBlock";
import styles from "./FloatingActions.module.css";

/** Buttons fixed in the corner: "Ask Anything" next to "Meet Online".
 *  Hidden while the home hero button is on screen, so the first screen has one main action. */
export default function FloatingActions() {
  const pathname = usePathname();
  const [away, setAway] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero-cta]");
    if (!hero) {
      setAway(false);
      return;
    }
    const io = new IntersectionObserver(([e]) => setAway(e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className={`${styles.wrap} ${away ? styles.away : ""}`}>
      <AskWidget />
      <CalBlock />
    </div>
  );
}
