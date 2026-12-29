"use client";
import Image from "next/image";
import { useState } from "react";
import { GAMMES, SOINS } from "@/contenu/cosmetique";
import { prixAffiche } from "@/contenu/marque";
import { PHOTOS } from "@/contenu/photos";
import { Ajouter } from "./Ajouter";
import styles from "./Boutique.module.css";

export function Soins() {
  const [i, setI] = useState(0);
  const g = GAMMES[i];
  return (
    <div className="contenu page section">
      <h1>Cosmétique</h1>
      <p className={styles.chapo}>Choisissez votre teint, la gamme et ses prix s’affichent.</p>
      <div className={styles.gammes}>{GAMMES.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.nom}</button>)}</div>
      <div className={styles.gamme}>
        <Image key={g.id} src={PHOTOS[g.photo]} alt={`Gamme ${g.nom.toLowerCase()}`} sizes="(max-width: 760px) 100vw, 52vw" loading="eager" />
        <div>
          {(["Visage", "Corps"] as const).map((z) => (
            <section key={z}>
              <h2>{z}</h2>
              <ul className={styles.tarif}>
                {g.soins.filter((s) => s.zone === z).map((s) => (
                  <li key={s.id}><span>{s.nom}</span><span>{prixAffiche(s.prix)}</span><Ajouter court id={`g|${g.id}|${s.id}`} nom={`${s.nom}, gamme ${g.nom.toLowerCase()}`} /></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <h2 style={{ marginTop: "var(--espace)" }}>Les soins à part</h2>
      <ul className={styles.soins}>
        {SOINS.map((s) => (
          <li key={s.id}>
            <Image src={PHOTOS[s.photo]} alt="" sizes="(max-width: 760px) 45vw, 19vw" />
            <h3>{s.nom}</h3>
            <p><strong>{prixAffiche(s.prix)}</strong><br />{s.usage}</p>
            <Ajouter court id={`s|${s.id}`} nom={s.nom} />
          </li>
        ))}
      </ul>
      <p className={styles.aide}>Peau sensible, grossesse ou traitement en cours : demandez la composition et l’avis d’un professionnel de santé avant d’utiliser un nouveau soin.</p>
    </div>
  );
}
