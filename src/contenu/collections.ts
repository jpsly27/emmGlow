import type { IdPhoto } from "./photos";

export type Couleur = { id: string; nom: string; hex: string; photo: IdPhoto };
export type Collection = {
  slug: string; nom: string; genre: string; resume: string; texte: string;
  prix?: number; couleurs: Couleur[]; choix: "Couleur" | "Motif"; film?: string; affiche: IdPhoto; autres?: IdPhoto[]; note?: string;
};

const c = (id: string, nom: string, hex: string, photo: IdPhoto): Couleur => ({ id, nom, hex, photo });

export const COLLECTIONS: Collection[] = [
  {
    slug: "eclat", nom: "Éclat", genre: "Robe courte", resume: "Trois modèles, onze couleurs",
    texte: "Des robes amples et froncées, tournées de nuit dans les rues d’Abidjan. Trois modèles : col droit, une épaule, ou épaules dénudées à volants.",
    film: "/videos/eclat.mp4", affiche: "eclat-trio", autres: ["eclat-vitrine", "eclat-trio"], choix: "Couleur",
    note: "Précisez le modèle voulu dans la conversation : tous les modèles n’existent peut-être pas dans chaque couleur.",
    couleurs: [
      c("bleu", "Bleu électrique", "#1e8fd0", "eclat-bleu"), c("rose", "Rose", "#c0127f", "eclat-rose"), c("rouge", "Rouge", "#a3141a", "eclat-rouge"),
      c("terracotta", "Terracotta", "#c4501b", "eclat-terracotta"), c("jaune", "Jaune", "#c79a12", "eclat-jaune"), c("violet", "Violet", "#8f83b5", "eclat-violet"),
      c("vert", "Vert émeraude", "#5f8b7d", "eclat-vert"), c("marron", "Marron", "#7a2a12", "eclat-marron"), c("bordeaux", "Bordeaux", "#6a1526", "eclat-bordeaux"),
      c("beige", "Beige", "#dcb68a", "eclat-beige"), c("noir", "Noir", "#1b1b22", "eclat-noir"),
    ],
  },
  {
    slug: "angel", nom: "Angel", genre: "Combinaison", resume: "Quatre couleurs",
    texte: "La première collection de décembre. Une combinaison à manches bouffantes, ceinturée, à porter à l’église, au brunch ou à un événement.",
    film: "/videos/angel.mp4", affiche: "angel-pont", autres: ["angel-marche", "angel-studio", "angel-pont"], choix: "Couleur",
    couleurs: [
      c("blanc", "Blanc", "#f3f0ec", "angel-blanc"), c("bordeaux", "Bordeaux", "#7a1230", "angel-bordeaux"),
      c("fuchsia", "Fuchsia", "#d81b72", "angel-fuchsia"), c("terracotta", "Terracotta", "#a5481c", "angel-terracotta"),
    ],
  },
  {
    slug: "eminence", nom: "Éminence", genre: "Ensemble", resume: "De retour pour les fêtes",
    texte: "Un haut à revers et pans noués, un pantalon très large. L’ensemble est de nouveau disponible.",
    film: "/videos/eminence.mp4", affiche: "eminence-groupe", autres: ["eminence-groupe", "eminence-sourire"], choix: "Couleur",
    couleurs: [
      c("rose", "Rose et blanc", "#eda3cf", "eminence-rose"), c("rouge", "Rouge et blanc", "#c60d25", "eminence-rouge"), c("chocolat", "Chocolat et orange", "#4a2a2a", "eminence-chocolat"),
      c("noir", "Noir", "#1a1a20", "eminence-noir"), c("beige", "Beige", "#e3d6c3", "eminence-beige"),
    ],
  },
  {
    slug: "liora", nom: "Liora", genre: "Robe longue", resume: "Le bustier à volants",
    texte: "Bustier à revers, taille marquée et volants en cascade jusqu’au sol. Ici en rouge de Noël.",
    affiche: "liora-rouge", autres: ["liora-profil", "liora-longue"], choix: "Couleur",
    couleurs: [c("rouge", "Rouge", "#d1123a", "liora-rouge")],
    note: "D’autres couleurs existent selon les arrivages : demandez-les sur WhatsApp.",
  },
  {
    slug: "boubou", nom: "Boubou", genre: "Boubou long", resume: "Cinq couleurs",
    texte: "Un grand voile transparent et satiné, porté sur sa robe assortie.",
    film: "/videos/boubou.mp4", affiche: "boubou-champagne", choix: "Couleur",
    couleurs: [
      c("champagne", "Champagne", "#e3c07c", "boubou-champagne"), c("rouge", "Rouge", "#b80f1c", "boubou-rouge"), c("vert", "Vert", "#3cc3c4", "boubou-vert"),
      c("terracotta", "Terracotta", "#cf3a1c", "boubou-terracotta"), c("rose", "Rose", "#c90f70", "boubou-rose"),
    ],
  },
  {
    slug: "horizon", nom: "Horizon", genre: "Ensemble trois pièces", resume: "Dix couleurs annoncées",
    texte: "Chemise ample, haut court et pantalon large. Trois pièces à porter ensemble ou séparément.",
    affiche: "horizon-roi", choix: "Couleur",
    couleurs: [
      c("roi", "Bleu roi", "#1c49b8", "horizon-roi"), c("bordeaux", "Rouge bordeaux", "#a81a45", "horizon-bordeaux"), c("olive", "Vert olive", "#7f9422", "horizon-olive"),
      c("marron", "Marron", "#6a4540", "horizon-marron"), c("orange", "Orange", "#ec4a34", "horizon-orange"), c("rose", "Rose", "#e26a86", "horizon-rose"),
      c("nuit", "Bleu nuit", "#36446f", "horizon-nuit"), c("beige", "Beige", "#cfc6b6", "horizon-beige"), c("noir", "Noir", "#2f323b", "horizon-noir"),
    ],
  },
  {
    slug: "adjire", nom: "Adjiré", genre: "Robe longue bustier", resume: "Chaque tissu a son motif", prix: 20000,
    texte: "Une seule coupe, bustier et jupe ample, taillée dans des tissus adjiré tous différents. Le stock est limité : choisissez votre motif et envoyez-le.",
    affiche: "adjire-miroir", autres: ["adjire-miroir"], choix: "Motif",
    couleurs: ([
      [1, "Vert et citron", "#7d9a1e"], [2, "Rose vif", "#b94fb4"], [3, "Orange et noir", "#b8691f"], [4, "Brun et cuivre", "#6b4332"], [5, "Or et olive", "#8d7f45"], [6, "Prune et rose", "#6b4766"],
      [7, "Lavande et prune", "#6c5f92"], [8, "Rouge corail", "#c93c3a"], [9, "Marine et blanc", "#38366e"], [10, "Magenta", "#8c1c7d"], [11, "Orange feu", "#c04a26"], [12, "Rouge et crème", "#92243a"],
      [13, "Framboise", "#a83553"], [14, "Aubergine et blanc", "#5c3350"], [15, "Bleu et blanc", "#4a5f9e"], [16, "Indigo", "#3b2f8a"],
    ] as const).map(([n, nom, hex]) => c(`m${n}`, nom, hex, `adjire-${n}` as IdPhoto)),
  },
];

export const TAILLES = ["S", "M", "L", "XL", "2XL"];
export const collection = (slug: string) => COLLECTIONS.find((x) => x.slug === slug);
