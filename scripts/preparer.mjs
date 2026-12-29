// Prépare les photos du site : recadrage (textes incrustés hors cadre), WebP, puis génère src/contenu/photos.ts.
import sharp from "sharp";
import { mkdir, rm, writeFile, access } from "node:fs/promises";
const i = (n) => `data/images/${n}.png`, c = (n) => `data/catalogue/${n}.jpg`;
const H = [0, 0.2, 0, 0], L = [0, 0.165, 0, 0], T = [0.02, 0.225, 0.02, 0.29];
// nom: [source, gauche, haut, droite, bas] en fractions retirées
const P = {
  "eclat-noir": [i("noir2")], "eclat-beige": [i("rougeS2")], "eclat-bordeaux": [i("beigeS2")], "eclat-marron": [i("marronS1")],
  "eclat-rouge": [i("rouge2")], "eclat-vert": [i("vert1")], "eclat-jaune": [i("violet3")], "eclat-violet": [i("zviolet4")], "eclat-bleu": [i("zblG2")],
  "eclat-rose": [i("bleu3"), 0.14, 0.3, 0.1, 0], "eclat-terracotta": [i("terra1"), 0.1, 0.24, 0.1, 0], "eclat-vitrine": [i("zviolet3")], "eclat-trio": [i("zbleu2")],
  "angel-blanc": [i("angel2")], "angel-bordeaux": [i("angel3")], "angel-fuchsia": [i("angel6")], "angel-terracotta": [i("angel13")], "angel-pont": [i("angel8")], "angel-marche": [i("angel5")], "angel-studio": [i("angelS1")],
  "eminence-groupe": [i("emin1")], "eminence-noir": [i("emin4")], "eminence-chocolat": [i("emin3")], "eminence-beige": [i("emin7")], "eminence-rose": [i("emin8")], "eminence-rouge": [i("emin13")], "eminence-sourire": [i("emin10")],
  "liora-rouge": [i("liora2"), ...L], "liora-profil": [i("liora1"), ...L], "liora-longue": [i("liora9"), ...L],
  "boubou-champagne": [i("boub2")], "boubou-rouge": [i("boub4")], "boubou-vert": [i("boub5")], "boubou-terracotta": [i("boub7")], "boubou-rose": [i("boub9")],
  "horizon-noir": [i("horiz2"), ...H], "horizon-bordeaux": [i("horiz4"), ...H], "horizon-olive": [i("horiz5"), ...H], "horizon-marron": [i("horiz7"), ...H], "horizon-orange": [i("horiz8"), ...H],
  "horizon-roi": [i("horiz12"), ...H], "horizon-rose": [i("horiz13"), ...H], "horizon-nuit": [i("horiz14"), ...H], "horizon-beige": [i("horiz17"), ...H],
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((n) => [`adjire-${n}`, [i(`adj${n}`), 0, 0.125, 0, 0]])),
  "adjire-miroir": [c("adjire-1")],
  "gamme-marron": [c("tarif-1"), ...T], "gamme-marron-clair": [c("tarif-2"), ...T], "gamme-clair": [c("tarif-3"), ...T], "gamme-metisse": [c("tarif-4"), 0.02, 0.19, 0.02, 0.325],
  "soin-savon-noir": [c("posologie-1"), 0.02, 0.405, 0.54, 0.35], "soin-lotion": [c("posologie-1"), 0.02, 0.66, 0.54, 0.0],
  "soin-gommage": [c("posologie-3"), 0.02, 0.1, 0.54, 0.57], "soin-levres-rose": [c("posologie-3"), 0.02, 0.445, 0.54, 0.325], "soin-levres": [c("posologie-3"), 0.02, 0.69, 0.54, 0.01],
  "soin-vergetures-savon": [c("posologie-4"), 0, 0.1, 0.42, 0.5], "soin-vergetures-beurre": [c("posologie-4"), 0, 0.525, 0.42, 0.115],
};
const ECLAT = ["bleu", "rose", "rouge", "terracotta", "jaune", "violet", "vert", "marron", "bordeaux", "beige", "noir"];
for (const d of ["photos", "vitrine"]) { await rm(`src/images/${d}`, { recursive: true, force: true }); await mkdir(`src/images/${d}`, { recursive: true }); }
await Promise.all(Object.entries(P).map(async ([id, [src, g = 0, h = 0, d = 0, b = 0]]) => {
  const { width: w, height: t } = await sharp(src).metadata();
  await sharp(src).extract({ left: Math.round(w * g), top: Math.round(t * h), width: Math.floor(w * (1 - g - d)), height: Math.floor(t * (1 - h - b)) }).webp({ quality: 84 }).toFile(`src/images/photos/${id}.webp`);
}));
/** Efface les restes presque transparents, ne garde que la silhouette principale, puis recadre dessus. */
async function epurer(f, { cheveux = 0, pieds = 1, sansRose = false } = {}) {
  const { data, info: { width: w, height: h } } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const vu = new Int32Array(w * h); let n = 0, best = 0, bestN = 0;
  for (let s = 0; s < w * h; s++) {
    if (vu[s] || data[s * 4 + 3] < 90) continue;
    n++; const pile = [s]; vu[s] = n; let t = 0;
    while (pile.length) { const p = pile.pop(); t++; const x = p % w;
      for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < w * h && !vu[q] && data[q * 4 + 3] >= 90) { vu[q] = n; pile.push(q); } }
    if (t > best) { best = t; bestN = n; }
  }
  let [x0, x1, y0, y1] = [w, 0, h, 0];
  for (let p = 0; p < w * h; p++) {
    if (vu[p] !== bestN) { data[p * 4 + 3] = 0; continue; }
    const x = p % w, y = (p / w) | 0;
    // Reste de la robe rose de la voisine, sur la manche bleue.
    const [r, v, b] = data.subarray(p * 4, p * 4 + 3);
    if (sansRose && r > v + 35 && b > v + 15) { data[p * 4 + 3] = 0; continue; }
    // Cheveux et chaussures sombres sur fond sombre : le détourage les rend à moitié transparents, on leur rend leur densité.
    data[p * 4 + 3] = Math.min(255, Math.round((data[p * 4 + 3] - 70) * (y < h * cheveux ? 5 : 1.38 + 2.6 * Math.min(1, Math.max(0, (y / h - pieds) / 0.06))))); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 });
}
const REGLAGES = { jaune: { cheveux: 0.29, pieds: 0.79 }, bleu: { sansRose: true } };
const vit = [];
for (const id of ECLAT) {
  const f = `data/detoure/${id}.png`;
  if (!(await access(f).then(() => true, () => false))) { console.log("détourage absent", id); continue; }
  await (await epurer(f, REGLAGES[id])).resize({ height: 1300, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 92 }).toFile(`src/images/vitrine/${id}.webp`);
  vit.push(id);
}
const v = (s) => s.replace(/-(\w)/g, (_, x) => x.toUpperCase());
const bloc = (dossier, ids, p, nom) => ids.map((x) => `import ${p}${v("-" + x)} from "@/images/${dossier}/${x}.webp";`).join("\n") + `\n\nexport const ${nom} = {\n${ids.map((x) => `  "${x}": ${p}${v("-" + x)},`).join("\n")}\n} satisfies Record<string, StaticImageData>;\n`;
await writeFile("src/contenu/photos.ts", `// Fichier généré par scripts/preparer.mjs, ne pas modifier à la main.\nimport type { StaticImageData } from "next/image";\n${bloc("photos", Object.keys(P), "p", "PHOTOS")}\n${bloc("vitrine", vit, "s", "SILHOUETTES")}\nexport type IdPhoto = keyof typeof PHOTOS;\n`);
console.log(Object.keys(P).length, vit.length);
