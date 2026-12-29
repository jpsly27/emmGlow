import type { Metadata } from "next";
import { Carte } from "@/components/boutique/Carte";
import styles from "@/components/boutique/Boutique.module.css";
import { COLLECTIONS } from "@/contenu/collections";

export const metadata: Metadata = { title: "Collections" };
export default function Page() {
  return (
    <div className="contenu page section">
      <h1>Collections</h1>
      <p className={styles.chapo}>Touchez une couleur pour la voir portée.</p>
      <ul className={styles.grille}>{COLLECTIONS.map((c) => <li key={c.slug}><Carte c={c} sizes="(max-width: 760px) 92vw, 31vw" /></li>)}</ul>
    </div>
  );
}
