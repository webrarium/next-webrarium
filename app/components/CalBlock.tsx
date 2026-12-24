"use client";
import { useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import styles from "./CalBlock.module.css";
import { OPEN_CAL } from "./open-cal";

const CAL_LINK = "webrarium/30min";

/** Compact "Meet Online" button (Cal.com booking). Smaller than Cal's own floating
 *  button so it doesn't cover content on phones: icon-only on small screens. */
export default function CalBlock() {
  const api = useRef<any>(null);
  const params = useParams();
  const en = params?.locale === "en";
  const label = en ? "Meet Online" : "Онлайн-зустріч";

  async function getApi() {
    if (api.current) return api.current;
    const { getCalApi } = await import("@calcom/embed-react");
    const cal = await getCalApi();
    cal("ui", {
      styles: { branding: { brandColor: "#000000" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
    api.current = cal;
    return cal;
  }

  useEffect(() => {
    // preload the embed after first interaction (or 5s) so the modal opens instantly
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];
    const onInteract = () => {
      getApi();
      events.forEach((e) => window.removeEventListener(e, onInteract));
    };
    events.forEach((e) => window.addEventListener(e, onInteract, { passive: true, once: true }));
    const t = setTimeout(getApi, 5000);
    return () => {
      clearTimeout(t);
      events.forEach((e) => window.removeEventListener(e, onInteract));
    };
  }, []);

  async function open() {
    const cal = await getApi();
    cal("modal", { calLink: CAL_LINK, config: { layout: "month_view", theme: "dark" } });
  }

  useEffect(() => {
    window.addEventListener(OPEN_CAL, open);
    return () => window.removeEventListener(OPEN_CAL, open);
  }, []);

  return (
    <button type="button" className={styles.btn} onClick={open} aria-label={en ? "Meet Online — book a 30-minute call" : "Онлайн-зустріч — записатися на 30-хвилинну розмову"}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
