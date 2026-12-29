"use client";
import Image from "next/image";
import { article } from "@/contenu/commande";
import { lienWhatsApp, prixAffiche } from "@/contenu/marque";
import { PHOTOS } from "@/contenu/photos";
import { Lien } from "../commun/Lien";
import { changer, usePanier } from "./panier";
import styles from "./Boutique.module.css";

export function Commande() {
  const lignes = usePanier().flatMap((l) => { const a = article(l.id); return a ? [{ ...a, n: l.n }] : []; });
  const connu = lignes.reduce((s, l) => s + (l.prix ?? 0) * l.n, 0);
  const manque = lignes.some((l) => !l.prix);
  const total = manque ? (connu ? `${prixAffiche(connu)}, plus les articles dont le prix est à demander` : "À demander sur WhatsApp") : prixAffiche(connu);
  const message = `Bonjour Emm’glow, je voudrais commander :\n${lignes.map((l) => `- ${l.n} x ${l.nom} (${l.detail})${l.prix ? `, ${prixAffiche(l.prix * l.n)}` : ""}`).join("\n")}\nTotal : ${total}, hors livraison.\nEst-ce disponible, et combien coûte la livraison ?`;
  return (
    <div className="contenu page section">
      <div className={styles.commande}>
        <h1>Ma commande</h1>
        {lignes.length === 0 ? (
          <>
            <p className={styles.total}>Votre commande est vide. Ajoutez une robe ou un soin, puis envoyez le tout en un seul message.</p>
            <div className={styles.actions}><Lien className="bouton" href="/collections">Voir les collections</Lien><Lien className="bouton" data-clair="" href="/cosmetique">Voir la cosmétique</Lien></div>
          </>
        ) : (
          <>
            <ul className={styles.lignes}>
              {lignes.map((l) => (
                <li key={l.id}>
                  <Image src={PHOTOS[l.photo]} alt="" sizes="90px" />
                  <div><h2>{l.nom}</h2><p>{l.detail}</p></div>
                  <div className={styles.quantite}>
                    <button type="button" aria-label={`Retirer un ${l.nom}`} onClick={() => changer(l.id, -1)}>−</button>
                    <span aria-live="polite">{l.n}</span>
                    <button type="button" aria-label={`Ajouter un ${l.nom}`} onClick={() => changer(l.id, 1)}>+</button>
                  </div>
                  <strong>{l.prix ? prixAffiche(l.prix * l.n) : "Sur WhatsApp"}</strong>
                </li>
              ))}
            </ul>
            <p className={styles.total}>Total hors livraison : <strong>{total}</strong></p>
            <a className="bouton" href={lienWhatsApp(message)} target="_blank" rel="noopener noreferrer">Envoyer sur WhatsApp</a>
            <p className={styles.aide}>Le message s’ouvre déjà écrit. Rien ne part tant que vous n’appuyez pas sur Envoyer.</p>
          </>
        )}
      </div>
    </div>
  );
}
