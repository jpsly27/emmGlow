"use client";
import Image from "next/image";
import { useState } from "react";
import type { Collection } from "@/contenu/collections";
import { prixAffiche } from "@/contenu/marque";
import { PHOTOS } from "@/contenu/photos";
import { Lien } from "../commun/Lien";
import styles from "./Carte.module.css";

/** Une collection : la photo suit la couleur touchée. */
export function Carte({ c, sizes = "(max-width: 760px) 78vw, 30vw" }: { c: Collection; sizes?: string }) {
  const [i, setI] = useState<number | null>(null);
  const vue = i === null ? c.affiche : c.couleurs[i].photo;
  const montrees = c.couleurs.slice(0, 6);
  return (
    <article className={styles.carte}>
      <Lien href={`/collections/${c.slug}`} className={styles.photo} aria-label={`${c.genre} ${c.nom}`}>
        <Image key={vue} src={PHOTOS[vue]} alt={i === null ? `${c.genre} ${c.nom}` : `${c.genre} ${c.nom}, ${c.couleurs[i].nom.toLowerCase()}`} sizes={sizes} fill />
      </Lien>
      <div className={styles.bas}>
        <h3><Lien href={`/collections/${c.slug}`}>{c.nom}</Lien></h3>
        <p>{c.genre}<br />{prixAffiche(c.prix)}</p>
      </div>
      <ul className={styles.pastilles} aria-label={`${c.choix}s`}>
        {montrees.map((x, n) => (
          <li key={x.id}><button type="button" aria-label={x.nom} aria-pressed={n === i} style={{ "--c": x.hex } as React.CSSProperties} onClick={() => setI(n)} /></li>
        ))}
        {c.couleurs.length > 6 && <li><Lien href={`/collections/${c.slug}`} aria-label={`Voir les ${c.couleurs.length} ${c.choix.toLowerCase()}s`}>+{c.couleurs.length - 6}</Lien></li>}
      </ul>
    </article>
  );
}
