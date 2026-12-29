import { RESEAUX, TELEPHONE } from "@/contenu/marque";
import { Lien } from "./Lien";
import styles from "./PiedDePage.module.css";

export function PiedDePage() {
  return (
    <footer className={styles.pied}>
      <div className="contenu">
        <span className={`logo ${styles.marque}`} role="img" aria-label="Emm’glow" />
        <div className={styles.liens}>
          <nav aria-label="Pages"><Lien href="/collections">Collections</Lien><Lien href="/cosmetique">Cosmétique</Lien><Lien href="/commande">Ma commande</Lien></nav>
          <nav aria-label="Réseaux">{RESEAUX.map((r) => <a key={r.nom} href={r.href} target="_blank" rel="noopener noreferrer">{r.nom}</a>)}</nav>
          <p>Ouvert de 9h à 21h<br /><a href={`tel:${TELEPHONE.lien}`}>{TELEPHONE.affiche}</a></p>
        </div>
        <p className={styles.mention}>Proposition de site, pas encore validée par Emm’glow. Photos et films : Emm’glow.</p>
      </div>
    </footer>
  );
}
