"use client";
import { useSyncExternalStore } from "react";
import { article } from "@/contenu/commande";

// La commande vit dans localStorage : elle survit au rechargement et se partage entre onglets.
export type Ligne = { id: string; n: number };
const CLE = "emmglow-commande";
const VIDE: Ligne[] = [];
const abonnes = new Set<() => void>();
let cache: { brut: string | null; lignes: Ligne[] } = { brut: null, lignes: VIDE };

function lire(): Ligne[] {
  let brut: string | null;
  try { brut = localStorage.getItem(CLE); } catch { return cache.lignes; }
  if (brut === cache.brut) return cache.lignes;
  let lignes = VIDE;
  try {
    const lu: unknown = JSON.parse(brut ?? "[]");
    if (Array.isArray(lu)) lignes = lu.filter((l): l is Ligne => typeof l?.id === "string" && Number.isInteger(l.n) && l.n > 0 && l.n < 100 && Boolean(article(l.id)));
  } catch { /* valeur illisible : on repart de zéro */ }
  cache = { brut, lignes };
  return lignes;
}
function ecrire(lignes: Ligne[]) {
  const brut = JSON.stringify(lignes);
  cache = { brut, lignes };
  try { localStorage.setItem(CLE, brut); } catch { /* navigation privée : dure le temps de la visite */ }
  abonnes.forEach((f) => f());
}
const abonner = (f: () => void) => {
  abonnes.add(f);
  window.addEventListener("storage", f);
  return () => { abonnes.delete(f); window.removeEventListener("storage", f); };
};
export const usePanier = () => useSyncExternalStore(abonner, lire, () => VIDE);
export function changer(id: string, delta: number) {
  const l = lire();
  const ici = l.find((x) => x.id === id);
  const n = Math.min(99, (ici?.n ?? 0) + delta);
  if (!ici) return n > 0 ? ecrire([...l, { id, n }]) : undefined;
  ecrire(n > 0 ? l.map((x) => (x.id === id ? { id, n } : x)) : l.filter((x) => x.id !== id));
}
