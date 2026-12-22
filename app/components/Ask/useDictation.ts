"use client";
import { useEffect, useRef, useState } from "react";

const MAX = 120; // seconds
const TYPES = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];
export type DictationError = "unsupported" | "denied" | "failed" | "empty" | "busy";

/** Records the microphone, sends the recording for recognition and returns plain text. */
export function useDictation(lang: string, onText: (t: string) => void) {
  const [state, setState] = useState<"idle" | "rec" | "wait">("idle");
  const [sec, setSec] = useState(0);
  const [error, setError] = useState<DictationError | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const keep = useRef(true);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      keep.current = false;
      if (rec.current?.state === "recording") rec.current.stop();
    };
  }, []);
  useEffect(() => {
    if (state !== "rec") return;
    const from = Date.now();
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - from) / 1000);
      setSec(s);
      if (s >= MAX && rec.current?.state === "recording") rec.current.stop();
    }, 250);
    return () => clearInterval(t);
  }, [state]);

  async function start() {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") return setError("unsupported");
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      return setError("denied");
    }
    if (!alive.current) return stream.getTracks().forEach((t) => t.stop());
    const type = TYPES.find((t) => MediaRecorder.isTypeSupported(t));
    const r = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 48_000 });
    const parts: Blob[] = [];
    r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
    r.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      if (!keep.current) return void (alive.current && setState("idle"));
      setState("wait");
      try {
        const mime = (r.mimeType || type || "audio/mp4").split(";")[0];
        const ext = mime.includes("webm") ? "webm" : mime.includes("ogg") ? "ogg" : "m4a";
        const fd = new FormData();
        fd.append("audio", new File(parts, `voice.${ext}`, { type: mime }));
        fd.append("lang", lang);
        const res = await fetch("/api/ask/voice", { method: "POST", body: fd });
        const j = await res.json().catch(() => ({}));
        if (!alive.current) return;
        if (res.ok && j.text) onText(j.text);
        else setError(res.status === 422 ? "empty" : res.status === 429 ? "busy" : "failed");
      } catch {
        if (alive.current) setError("failed");
      }
      if (alive.current) setState("idle");
    };
    keep.current = true;
    rec.current = r;
    setSec(0);
    r.start();
    setState("rec");
  }
  const stop = (ok: boolean) => {
    keep.current = ok;
    if (rec.current?.state === "recording") rec.current.stop();
  };
  return { state, sec, error, start, stop };
}
