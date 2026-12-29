"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { marquerEntree } from "./etat-intro";
import styles from "./Coquille.module.css";

type Contexte = {
  aller: (href: string) => void;
  figer: (oui: boolean) => void;
};

const ContexteCoquille = createContext<Contexte | null>(null);

export function useCoquille() {
  const c = useContext(ContexteCoquille);
  if (!c) throw new Error("useCoquille doit être utilisé dans <Coquille>");
  return c;
}

const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Défilement doux, ancres et enseigne qui s’allume entre les pages. */
export function Coquille({ children }: { children: React.ReactNode }) {
  const routeur = useRouter();
  const chemin = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const volet = useRef<HTMLDivElement>(null);
  const attente = useRef<{ ancre: string | null } | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    marquerEntree();
    if (mouvementReduit() || !window.matchMedia("(pointer: fine)").matches) return;
    const l = new Lenis({ lerp: 0.12, anchors: false });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tic = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tic);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tic);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  const defilerVers = useCallback((ancre: string | null, direct: boolean) => {
    const cible = ancre ? document.getElementById(ancre) : null;
    if (lenis.current) {
      lenis.current.resize();
      lenis.current.scrollTo(cible ?? 0, { immediate: direct, force: true, duration: 1.1, offset: cible ? -8 : 0 });
    } else if (cible) {
      cible.scrollIntoView({ behavior: direct || mouvementReduit() ? "instant" : "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: direct || mouvementReduit() ? "instant" : "smooth" });
    }
    if (cible) {
      cible.setAttribute("tabindex", "-1");
      cible.focus({ preventScroll: true });
    }
  }, []);

  const aller = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      const ancre = url.hash ? decodeURIComponent(url.hash.slice(1)) : null;
      if (url.pathname === window.location.pathname) {
        defilerVers(ancre, false);
        window.history.replaceState(null, "", url.pathname + url.hash);
        return;
      }
      if (attente.current) return;
      attente.current = { ancre };
      const v = volet.current;
      if (!v || mouvementReduit()) {
        routeur.push(url.pathname);
        return;
      }
      gsap.killTweensOf(v);
      gsap.set(v, { visibility: "visible" });
      gsap.timeline({ onComplete: () => routeur.push(url.pathname) })
        .fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power2.out" })
        .fromTo(v.firstElementChild, { opacity: 0.12 }, { keyframes: [{ opacity: 1, duration: 0.04 }, { opacity: 0.2, duration: 0.07 }, { opacity: 1, duration: 0.05 }], ease: "none" }, 0.16);
    },
    [defilerVers, routeur],
  );

  // La page d'arrivée est montée : on se place, puis le volet repart.
  useEffect(() => {
    const demande = attente.current;
    if (!demande) return;
    attente.current = null;
    const id = requestAnimationFrame(() => {
      defilerVers(demande.ancre, true);
      ScrollTrigger.refresh();
      const v = volet.current;
      if (!v || mouvementReduit()) return;
      gsap.to(v, { opacity: 0, duration: 0.5, delay: 0.15, ease: "power2.inOut", onComplete: () => gsap.set(v, { visibility: "hidden" }) });
    });
    return () => cancelAnimationFrame(id);
  }, [chemin, defilerVers]);

  const figer = useCallback((oui: boolean) => {
    document.documentElement.style.overflow = oui ? "hidden" : "";
    if (oui) lenis.current?.stop();
    else lenis.current?.start();
  }, []);

  const valeur = useMemo(() => ({ aller, figer }), [aller, figer]);

  return (
    <ContexteCoquille.Provider value={valeur}>
      {children}
      <div ref={volet} className={styles.volet} aria-hidden="true">
        <span className="logo" />
      </div>
    </ContexteCoquille.Provider>
  );
}
