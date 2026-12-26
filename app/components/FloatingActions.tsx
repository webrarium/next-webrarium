"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AskWidget from "./Ask/AskWidget";
import CalBlock from "./CalBlock";
import styles from "./FloatingActions.module.css";

/** Buttons fixed in the corner: "Ask Anything" next to "Meet Online".
 *  Hidden while a block with its own main button (data-main-cta) is on screen, so they never cover it. */
export default function FloatingActions() {
  const pathname = usePathname();
  const [away, setAway] = useState(false);

  useEffect(() => {
    const blocks = document.querySelectorAll("[data-main-cta]");
    const visible = new Set<Element>();
    setAway(false);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
      setAway(visible.size > 0);
    });
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className={`${styles.wrap} ${away ? styles.away : ""}`}>
      <AskWidget />
      <CalBlock />
    </div>
  );
}
