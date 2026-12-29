"use client";
import Image from "next/image";
import { useState } from "react";
import { COLLECTIONS, TAILLES, type Collection } from "@/contenu/collections";
import { lienWhatsApp, prixAffiche } from "@/contenu/marque";
import { PHOTOS } from "@/contenu/photos";
import { Film } from "../commun/Film";
import { Lien } from "../commun/Lien";
import { Ajouter } from "./Ajouter";
import styles from "./Boutique.module.css";

export function Fiche({ c }: { c: Collection }) {
  const [i, setI] = useState(0);
  const [taille, setTaille] = useState("");
  const coul = c.couleurs[i];
  const rang = COLLECTIONS.findIndex((x) => x.slug === c.slug);
  const suivante = COLLECTIONS[(rang + 1) % COLLECTIONS.length];
  const id = `v|${c.slug}|${coul.id}${taille ? `|${taille}` : ""}`;
  return (
    <>
      <div className={`contenu page ${styles.fiche}`}>
        <div className={styles.grande}>
          <Image key={coul.photo} src={PHOTOS[coul.photo]} alt={`${c.genre} ${c.nom}, ${coul.nom.toLowerCase()}`} sizes="(max-width: 760px) 92vw, 46vw" loading="eager" fetchPriority="high" fill />
        </div>
        <div className={styles.choix}>
          <h1>{c.nom}</h1>
          <p className={styles.prix}>{c.genre}. {prixAffiche(c.prix)}</p>
          <p>{c.texte}</p>
          <fieldset>
            <legend>{c.choix} : <strong>{coul.nom}</strong></legend>
            <ul className={c.choix === "Motif" ? styles.motifs : styles.pastilles}>
              {c.couleurs.map((x, n) => (
                <li key={x.id}>
                  <button type="button" aria-label={x.nom} aria-pressed={n === i} style={{ "--c": x.hex } as React.CSSProperties} onClick={() => setI(n)}>
                    {c.choix === "Motif" && <Image src={PHOTOS[x.photo]} alt="" sizes="90px" />}
                  </button>
                </li>
              ))}
            </ul>
          </fieldset>
          <fieldset>
            <legend>Taille</legend>
            <div className={styles.tailles}>
              {TAILLES.map((t) => <button key={t} type="button" aria-pressed={t === taille} onClick={() => setTaille(t === taille ? "" : t)}>{t}</button>)}
            </div>
            <p className={styles.aide}>Vous hésitez ? Laissez vide, Emm’glow vous conseille dans la conversation.</p>
          </fieldset>
          <div className={styles.actions}>
            <Ajouter id={id} nom={`${c.genre} ${c.nom}, ${coul.nom}`} />
            <a className="bouton" data-clair="" target="_blank" rel="noopener noreferrer" href={lienWhatsApp(`Bonjour Emm’glow, la ${c.nom} m’intéresse (${c.genre.toLowerCase()}, ${coul.nom.toLowerCase()}${taille ? `, taille ${taille}` : ""}). Est-elle disponible ?`.replace("la Boubou", "le Boubou"))}>Demander sur WhatsApp</a>
          </div>
          {c.note && <p className={styles.aide}>{c.note}</p>}
        </div>
      </div>
      {(c.film || c.autres) && (
        <div className={`contenu ${styles.suite}`}>
          {c.film && <div><Film src={c.film} affiche={c.film.replace(".mp4", ".jpg")} alt={`Film de la collection ${c.nom}`} /></div>}
          {c.autres?.map((p) => <div key={p}><Image src={PHOTOS[p]} alt={`${c.genre} ${c.nom} portée`} sizes="(max-width: 760px) 92vw, 31vw" fill /></div>)}
        </div>
      )}
      <Lien className={styles.suivante} href={`/collections/${suivante.slug}`}>
        <span>Collection suivante</span><strong>{suivante.nom}</strong>
      </Lien>
    </>
  );
}
