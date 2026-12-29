import type { IdPhoto } from "./photos";

export type Soin = { id: string; nom: string; zone: "Visage" | "Corps"; prix: number };
export type Gamme = { id: string; nom: string; photo: IdPhoto; soins: Soin[] };

const gamme = (id: string, nom: string, photo: IdPhoto, [lotion, savonV, creme, savon, gel, lait, gommage]: number[]): Gamme => ({
  id, nom, photo,
  soins: [
    { id: "lotion", nom: "Lotion", zone: "Visage", prix: lotion }, { id: "savon-visage", nom: "Savon", zone: "Visage", prix: savonV }, { id: "creme", nom: "Crème", zone: "Visage", prix: creme },
    { id: "savon", nom: "Savon de corps", zone: "Corps", prix: savon }, { id: "gel", nom: "Gel de corps", zone: "Corps", prix: gel }, { id: "lait", nom: "Lait de corps", zone: "Corps", prix: lait }, { id: "gommage", nom: "Gommage", zone: "Corps", prix: gommage },
  ],
});

/** Grille tarifaire du catalogue WhatsApp, relevée le 29 décembre 2026. */
export const GAMMES: Gamme[] = [
  gamme("marron", "Teint marron", "gamme-marron", [5000, 4000, 4000, 10000, 12000, 10000, 10000]),
  gamme("marron-clair", "Teint marron clair", "gamme-marron-clair", [5000, 4000, 4000, 10000, 12000, 10000, 10000]),
  gamme("metisse", "Teint métisse", "gamme-metisse", [5000, 4000, 5000, 14000, 14000, 13000, 10000]),
  gamme("clair", "Teint clair", "gamme-clair", [5000, 4000, 5000, 13000, 14000, 12000, 10000]),
];

export type SoinSeul = { id: string; nom: string; prix?: number; usage: string; photo: IdPhoto };
/** Usage repris de la fiche « Rôle et posologie des produits ». */
export const SOINS: SoinSeul[] = [
  { id: "savon-noir", nom: "Savon noir visage", prix: 6000, usage: "Matin et soir. Laver, puis rincer aussitôt, sans laisser poser.", photo: "soin-savon-noir" },
  { id: "levres-rose", nom: "Crème lèvres rose", usage: "Sur les lèvres, matin et soir. Sans rincer.", photo: "soin-levres-rose" },
  { id: "levres", nom: "Crème hydratante lèvres", usage: "Pour les lèvres sèches, autant de fois que nécessaire.", photo: "soin-levres" },
  { id: "vergetures-savon", nom: "Savon noir vergetures", prix: 8000, usage: "Le soir, sur peau lavée, à garder jusqu’au lendemain.", photo: "soin-vergetures-savon" },
  { id: "vergetures-beurre", nom: "Beurre vergetures", prix: 8000, usage: "En journée, après le bain, sur les zones concernées.", photo: "soin-vergetures-beurre" },
];
