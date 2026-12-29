"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TELEPHONE } from "@/contenu/marque";
import { usePanier } from "../boutique/panier";
import { useCoquille } from "./Coquille";
import { EtatBoutique } from "./EtatBoutique";
import { Lien } from "./Lien";
import styles from "./Entete.module.css";

const MENU = [
  { nom: "Collections", href: "/collections" },
  { nom: "Cosmétique", href: "/cosmetique" },
];

export function Entete() {
  const chemin = usePathname();
  const { figer } = useCoquille();
  const [etat, setEtat] = useState<"haut" | "cache" | "visible">("haut");
  const [ouvert, setOuvert] = useState(false);
  const dernier = useRef(0);
  const dialogue = useRef<HTMLDialogElement>(null);
  const total = usePanier().reduce((s, l) => s + l.n, 0);

  useEffect(() => {
    const surDefilement = () => {
      const y = window.scrollY;
      const delta = y - dernier.current;
      if (y < 60) setEtat("haut");
      else if (delta > 6) setEtat("cache");
      else if (delta < -6) setEtat("visible");
      if (Math.abs(delta) > 6) dernier.current = y;
    };
    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, []);

  useEffect(() => {
    const d = dialogue.current;
    if (!d) return;
    if (ouvert && !d.open) { d.showModal(); figer(true); }
    if (!ouvert && d.open) { d.close(); figer(false); }
  }, [ouvert, figer]);

  const commande = `Ma commande${total ? ` (${total})` : ""}`;
  return (
    <header className={styles.entete} data-etat={etat} data-nuit={(chemin === "/" && etat === "haut") || undefined}>
      <Lien href="/" className={styles.marque} aria-label="Emm’glow, accueil"><span className="logo" /></Lien>
      <nav className={styles.nav} aria-label="Navigation principale">
        {MENU.map((l) => <Lien key={l.href} href={l.href} aria-current={chemin.startsWith(l.href) ? "page" : undefined}>{l.nom}</Lien>)}
      </nav>
      <Lien href="/commande" className={styles.commande} aria-current={chemin === "/commande" ? "page" : undefined}>{commande}</Lien>
      <button type="button" className={styles.menu} onClick={() => setOuvert(true)} aria-haspopup="dialog">Menu</button>

      <dialog ref={dialogue} className={styles.panneau} aria-label="Menu" onClose={() => { setOuvert(false); figer(false); }}>
        <div className={styles.haut}>
          <span className={`logo ${styles.marque}`} />
          <button type="button" className={styles.menu} onClick={() => setOuvert(false)}>Fermer</button>
        </div>
        <nav aria-label="Menu mobile" className={styles.grands}>
          {[{ nom: "Accueil", href: "/" }, ...MENU, { nom: commande, href: "/commande" }].map((l) => (
            <Lien key={l.href} href={l.href} aria-current={l.href === chemin ? "page" : undefined} onClick={() => setOuvert(false)}>{l.nom}</Lien>
          ))}
        </nav>
        <p><EtatBoutique /><br />{TELEPHONE.affiche}</p>
      </dialog>
    </header>
  );
}
