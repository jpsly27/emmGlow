"use client";
import { useEffect, useRef, useState } from "react";
import { changer } from "./panier";

export function Ajouter({ id, nom, court = false }: { id: string; nom: string; court?: boolean }) {
  const [fait, setFait] = useState(false);
  const minuteur = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(minuteur.current), []);
  return (
    <button
      type="button" className={court ? "ajout" : "bouton"} aria-label={`Ajouter ${nom} à ma commande`} data-fait={fait || undefined}
      onClick={() => { changer(id, 1); setFait(true); clearTimeout(minuteur.current); minuteur.current = setTimeout(() => setFait(false), 1600); }}
    >
      <span aria-live="polite">{fait ? "Ajouté" : court ? "Ajouter" : "Ajouter à ma commande"}</span>
    </button>
  );
}
