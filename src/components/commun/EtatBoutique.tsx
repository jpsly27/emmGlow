"use client";
import { useSyncExternalStore } from "react";
import { etatBoutique } from "@/contenu/marque";
const chaqueMinute = (f: () => void) => { const id = setInterval(f, 60_000); return () => clearInterval(id); };
export function EtatBoutique() {
  return <>{useSyncExternalStore(chaqueMinute, () => etatBoutique(new Date()), () => "Ouvert de 9h à 21h")}</>;
}
