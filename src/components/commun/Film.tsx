"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Film.module.css";

/** Vidéo muette en boucle : elle ne se charge et ne tourne que visible, et peut être arrêtée. */
export function Film({ src, affiche, alt }: { src: string; affiche: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const voulu = useRef(true);
  const [joue, setJoue] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    voulu.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && voulu.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={styles.film}>
      <video ref={ref} src={src} poster={affiche} muted loop playsInline preload="none" aria-label={alt} onPlay={() => setJoue(true)} onPause={() => setJoue(false)} />
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          voulu.current = v.paused;
          if (v.paused) v.play().catch(() => {});
          else v.pause();
        }}
      >
        {joue ? "Pause" : "Lire"}
      </button>
    </div>
  );
}
