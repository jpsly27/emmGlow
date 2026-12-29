import { collection } from "./collections";
import { GAMMES, SOINS } from "./cosmetique";
import type { IdPhoto } from "./photos";

export type Article = { id: string; nom: string; detail: string; prix?: number; photo: IdPhoto };

/** Retrouve un article depuis son identifiant : v|collection|couleur|taille, g|gamme|soin ou s|soin. */
export function article(id: string): Article | null {
  const [t, a, b, taille] = id.split("|");
  if (t === "v") {
    const c = collection(a);
    const coul = c?.couleurs.find((x) => x.id === b);
    return c && coul ? { id, nom: `${c.genre} ${c.nom}`, detail: `${coul.nom}, taille ${taille || "à préciser"}`, prix: c.prix, photo: coul.photo } : null;
  }
  if (t === "g") {
    const g = GAMMES.find((x) => x.id === a);
    const s = g?.soins.find((x) => x.id === b);
    return g && s ? { id, nom: s.zone === "Visage" ? `${s.nom} visage` : s.nom, detail: `Gamme ${g.nom.toLowerCase()}`, prix: s.prix, photo: g.photo } : null;
  }
  const s = t === "s" ? SOINS.find((x) => x.id === a) : undefined;
  return s ? { id, nom: s.nom, detail: "Cosmétique", prix: s.prix, photo: s.photo } : null;
}
