"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { collection } from "@/contenu/collections";
import { SILHOUETTES } from "@/contenu/photos";
import { dejaEntre } from "../commun/etat-intro";
import { Lien } from "../commun/Lien";
import styles from "./Vitrine.module.css";

const COULEURS = collection("eclat")!.couleurs;
// Bords des neuf signes du logo, en pourcentage de sa largeur : l'enseigne s'allume lettre par lettre.
const SIGNES = [[0, 10], [10, 25], [25, 40], [40, 44], [44, 57], [57, 67], [67, 80], [80, 96], [96, 100]];
const reduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** La vitrine lumineuse du film Éclat : elle s'allume, on y change la couleur de la robe, puis on entre dedans en défilant. */
export function Vitrine() {
  const racine = useRef<HTMLElement>(null);
  const [actif, setActif] = useState(0);
  const [touche, setTouche] = useState(false);
  const enCours = useRef(false);
  const dernier = useRef(0);
  const voulu = useRef(0);
  const [toutes, setToutes] = useState(false);

  const choisir = useCallback((i: number) => {
    voulu.current = (i + COULEURS.length) % COULEURS.length;
    if (voulu.current === dernier.current || enCours.current) return;
    const p = racine.current?.querySelectorAll("[data-tube]");
    if (!p?.length || reduit()) { dernier.current = voulu.current; return setActif(voulu.current); }
    enCours.current = true;
    // Le tube baisse une fois, la robe change dans le noir, la lumière revient quand l'image est là.
    const changer = () => {
      const n = voulu.current;
      dernier.current = n;
      setActif(n);
      // On laisse React poser l'image, puis on attend qu'elle soit chargée et décodée, 4 s au plus.
      setTimeout(async () => {
        const img = racine.current?.querySelector<HTMLImageElement>(`img[data-rang="${n}"]`);
        await Promise.race([img?.decode().catch(() => {}), new Promise((r) => setTimeout(r, 4000))]);
        if (!p[0].isConnected) return;
        // Un autre clic est arrivé pendant l'attente : on passe directement à cette couleur.
        if (voulu.current !== n) return changer();
        gsap.to(p, { opacity: 1, duration: 0.42, ease: "power2.out" });
        enCours.current = false;
      }, 90);
    };
    gsap.to(p, { opacity: 0.1, duration: 0.13, ease: "power2.in", overwrite: true, onComplete: changer });
  }, []);

  // Les autres couleurs se chargent une fois la page affichée, pour que chaque choix soit immédiat.
  useEffect(() => {
    const id = setTimeout(() => setToutes(true), 2600);
    return () => clearTimeout(id);
  }, []);

  useLayoutEffect(() => {
    const el = racine.current;
    if (!el || reduit()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (!dejaEntre() && window.scrollY < 40) {
        gsap.timeline({ defaults: { ease: "none" } })
          .set("[data-tube]", { opacity: 0 })
          .set("[data-signe]", { opacity: 0 })
          .set("[data-texte]", { opacity: 0 })
          .set("[data-enseigne]", { color: "#f3f6f1" })
          .to("[data-signe]", { opacity: 1, duration: 0.05, stagger: { each: 0.09, from: "random" } }, 0.35)
          .to("[data-tube]", { opacity: 0.35, duration: 0.05 }, 1.45)
          .to("[data-tube]", { opacity: 0.08, duration: 0.1 }, 1.52)
          .to("[data-tube]", { opacity: 1, duration: 0.55, ease: "power2.out" }, 1.95)
          .to("[data-enseigne]", { color: "#1b1512", duration: 0.3 }, 1.95)
          .fromTo("[data-femme]", { filter: "brightness(0)" }, { filter: "brightness(1)", duration: 0.7, ease: "power2.out", clearProps: "filter" }, 2.05)
          .to("[data-texte]", { opacity: 1, duration: 0.7, ease: "power2.out" }, 2.15);
      }
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.4 }, defaults: { ease: "none" } });
      tl.fromTo("[data-sortie]", { opacity: 1 }, { opacity: 0, duration: 0.22, immediateRender: false }, 0)
        .to("[data-boite]", { scale: () => 2.6 * Math.max(innerWidth / (el.querySelector<HTMLElement>("[data-boite]")!.offsetWidth), innerHeight / (el.querySelector<HTMLElement>("[data-boite]")!.offsetHeight)), duration: 1, ease: "power2.in" }, 0)
        .to("[data-femme]", { yPercent: 14, opacity: 0, duration: 0.3 }, 0.5)
        .to("[data-enseigne]", { opacity: 0, duration: 0.25 }, 0.45);
    }, el);
    return () => ctx.revert();
  }, []);

  // Tant que personne n'a choisi, la vitrine présente les couleurs l'une après l'autre.
  useEffect(() => {
    if (touche || reduit()) return;
    const id = setInterval(() => { if (!document.hidden && window.scrollY < 80) choisir(dernier.current + 1); }, 4200);
    return () => clearInterval(id);
  }, [touche, choisir]);

  const c = COULEURS[actif];
  return (
    <section ref={racine} className={styles.vitrine} style={{ "--robe": c.hex } as React.CSSProperties} aria-label="La robe Éclat">
      <div className={styles.scene}>
        <div className={styles.rue} aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <div className={styles.boite} data-boite>
          <div className={styles.halo} data-tube aria-hidden="true" />
          <div className={styles.cadre}>
            <div className={styles.panneau} data-tube aria-hidden="true" />
            <div className={styles.enseigne} data-enseigne aria-hidden="true">
              {SIGNES.map(([a, b]) => <span key={a} data-signe className="logo" style={{ clipPath: `inset(-20% ${100 - b}% -20% ${a}%)` }} />)}
            </div>
          </div>
          <div className={styles.femme} data-femme>
            {COULEURS.map((x, i) => {
              const ecart = Math.min(Math.abs(i - actif), COULEURS.length - Math.abs(i - actif));
              return ecart > 1 && !toutes ? null : (
                <Image key={x.id} src={SILHOUETTES[x.id as keyof typeof SILHOUETTES]} alt={i === actif ? `Robe Éclat, ${x.nom.toLowerCase()}` : ""} data-rang={i} data-actif={i === actif || undefined} sizes="(max-width: 760px) 60vw, 32vw" loading="eager" fetchPriority={i === 0 ? "high" : "auto"} />
              );
            })}
          </div>
        </div>
        <div className={styles.texte} data-sortie>
          <div data-texte>
            <h1>La robe Éclat s’allume en onze couleurs</h1>
            <p className={styles.nom} aria-live={touche ? "polite" : "off"}>{c.nom}</p>
            <ul className={styles.pastilles} aria-label="Couleurs de la robe Éclat">
              {COULEURS.map((x, i) => (
                <li key={x.id}><button type="button" aria-label={x.nom} aria-pressed={i === actif} style={{ "--c": x.hex } as React.CSSProperties} onClick={() => { setTouche(true); choisir(i); }} /></li>
              ))}
            </ul>
            <Lien className="bouton" data-neon="" href="/collections/eclat">Choisir ma robe</Lien>
          </div>
        </div>
      </div>
    </section>
  );
}
