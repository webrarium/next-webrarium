"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Odometer.module.css";

/**
 * A number that rolls up like an odometer when it scrolls into view.
 * The real digits stay in the DOM text (SEO, copy, screen readers); the 0–9 strip
 * above each digit is drawn with CSS ::before, so it never appears in the text.
 * Without JS or with reduced motion it simply shows the final value.
 */
export default function Odometer({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"final" | "start" | "run">("final");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("start");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          requestAnimationFrame(() => setPhase("run"));
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let n = 0;
  return (
    <span ref={ref} className={`${styles.odo} ${phase === "run" ? styles.run : ""} ${className || ""}`}>
      {Array.from(value).map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className={styles.d}>
            <span
              className={styles.col}
              style={{
                transform: phase === "start" ? "translateY(10em)" : "none",
                transitionDelay: `${n++ * 90}ms`,
              }}
            >
              {ch}
            </span>
          </span>
        ) : (
          <span key={i}>{ch}</span>
        )
      )}
    </span>
  );
}
