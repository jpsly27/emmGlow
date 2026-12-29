"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { COLLECTIONS, collection } from "@/contenu/collections";
import { GAMMES } from "@/contenu/cosmetique";
import { CATALOGUE, lienWhatsApp, prixAffiche, TELEPHONE } from "@/contenu/marque";
import { PHOTOS } from "@/contenu/photos";
import { Carte } from "../boutique/Carte";
import { EtatBoutique } from "../commun/EtatBoutique";
import { Film } from "../commun/Film";
import { Lien } from "../commun/Lien";
import styles from "./Accueil.module.css";

const ANGEL = collection("angel")!;
const ADJIRE = collection("adjire")!;

export function Angel() {
  return (
    <section className={styles.angel} aria-labelledby="titre-angel">
      <div className={`contenu ${styles.angelGrille}`}>
        <div className={styles.angelFilm}><Film src="/videos/angel.mp4" affiche="/videos/angel.jpg" alt="Quatre femmes en combinaison Angel marchent sur un pont, la nuit" /></div>
        <div className={styles.angelTexte}>
          <h2 id="titre-angel">Angel, la combinaison de décembre</h2>
          <p>À l’église, au brunch, à un événement : une seule pièce, plusieurs façons de la porter.</p>
          <ul>
            {ANGEL.couleurs.map((c) => (
              <li key={c.id}><Image src={PHOTOS[c.photo]} alt="" sizes="(max-width: 760px) 22vw, 11vw" /><span>{c.nom}</span></li>
            ))}
          </ul>
          <Lien className="bouton" href="/collections/angel">Voir Angel</Lien>
        </div>
      </div>
    </section>
  );
}

export function Podium() {
  const racine = useRef<HTMLElement>(null);
  const piste = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = racine.current, p = piste.current;
    if (!el || !p) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    // Sur ordinateur, le défilement fait avancer le défilé. Sur téléphone, on glisse au doigt.
    mm.add("(min-width: 761px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const course = () => Math.max(0, p.scrollWidth - document.documentElement.clientWidth);
      p.style.overflow = "visible";
      gsap.to(p, { x: () => -course(), ease: "none", scrollTrigger: { trigger: el, pin: true, start: "top top", end: () => `+=${course()}`, scrub: 0.5, invalidateOnRefresh: true } });
      return () => { p.style.overflow = ""; };
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={racine} className={styles.podium} aria-labelledby="titre-podium">
      <div className={`contenu ${styles.podiumHaut}`}>
        <h2 id="titre-podium">Les collections</h2>
        <Lien className="lien" href="/collections">Tout voir</Lien>
      </div>
      <ul ref={piste} className={styles.piste}>
        {COLLECTIONS.filter((c) => c.slug !== "angel" && c.slug !== "adjire").map((c) => <li key={c.slug}><Carte c={c} /></li>)}
      </ul>
    </section>
  );
}

export function Adjire() {
  const racine = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({ trigger: racine.current, start: "top top", end: "bottom bottom", onUpdate: (s) => setI(Math.min(ADJIRE.couleurs.length - 1, Math.floor(s.progress * ADJIRE.couleurs.length))) });
    return () => st.kill();
  }, []);
  const c = ADJIRE.couleurs[i];
  return (
    <section ref={racine} className={styles.adjire} style={{ "--motif": c.hex } as React.CSSProperties} aria-labelledby="titre-adjire">
      <div className={styles.adjireScene}>
        <div className={styles.adjirePhotos}>
          {ADJIRE.couleurs.map((x, n) => <Image key={x.id} src={PHOTOS[x.photo]} alt={n === i ? `Robe Adjiré, motif ${x.nom.toLowerCase()}` : ""} data-actif={n === i || undefined} sizes="(max-width: 760px) 80vw, 36vw" fill />)}
        </div>
        <div className={styles.adjireTexte}>
          <h2 id="titre-adjire">Une seule coupe, jamais le même tissu</h2>
          <p className={styles.motif}>{c.nom}</p>
          <p>La robe Adjiré, <strong>{prixAffiche(ADJIRE.prix)}</strong></p>
          <Lien className="bouton" href="/collections/adjire">Choisir mon motif</Lien>
        </div>
      </div>
    </section>
  );
}

export function Cosmetique() {
  const [i, setI] = useState(0);
  const g = GAMMES[i];
  return (
    <section className={styles.cosmetique} aria-labelledby="titre-cosmetique">
      <div className={styles.cosmetiquePhoto}><Image key={g.id} src={PHOTOS[g.photo]} alt={`Gamme ${g.nom.toLowerCase()} : gel, savon, gommage, lait, lotion et crème`} sizes="(max-width: 760px) 100vw, 58vw" /></div>
      <div className={styles.cosmetiqueTexte}>
        <h2 id="titre-cosmetique">La cosmétique, par teint</h2>
        <p>Sept soins pour le visage et le corps dans chaque gamme, à partir de {prixAffiche(4000)}.</p>
        <ul>
          {GAMMES.map((x, n) => <li key={x.id}><button type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.nom}</button></li>)}
        </ul>
        <Lien className="bouton" href="/cosmetique">Voir les soins et les prix</Lien>
      </div>
    </section>
  );
}

export function Commander() {
  return (
    <section className={`section ${styles.commander}`} aria-labelledby="titre-commander">
      <div className="contenu">
        <h2 id="titre-commander">Écrivez plutôt que d’appeler</h2>
        <p>Préparez votre commande ici, puis envoyez-la sur WhatsApp. Emm’glow expédie partout.</p>
        <div className={styles.actions}>
          <a className="bouton" href={lienWhatsApp("Bonjour Emm’glow, j’ai une question :")} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a>
          <a className="lien" href={CATALOGUE} target="_blank" rel="noopener noreferrer">Voir le catalogue WhatsApp</a>
        </div>
        <p className={styles.etat}><EtatBoutique />. {TELEPHONE.affiche}</p>
      </div>
    </section>
  );
}
