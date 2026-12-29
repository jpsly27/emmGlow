// Détoure les robes ÉCLAT de la vitrine. DETOURAGE = package.json d'un projet qui a @imgly/background-removal-node.
// Usage : node scripts/detourer.mjs <couleur=image,gauche,haut,droite,bas ...> (bornes en fractions de l'image)
// Une 5e borne, facultative, donne la hauteur des genoux : les jambes sont détourées à part, agrandies, pour des pieds nets.
// Une 6e borne descend le raccord entre les deux détourages (par défaut : aux genoux).
// Jaune : jaune=pas-jaune,0,0.12,1,1,0.5,0.75
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";
const entree = createRequire(process.env.DETOURAGE).resolve("@imgly/background-removal-node");
const { removeBackground } = await import(pathToFileURL(entree).href);
const sharp = createRequire(entree)("sharp");
const H = 1600;
const detourer = async (png) => Buffer.from(await (await removeBackground(new Blob([png], { type: "image/png" }), { publicPath: pathToFileURL(path.dirname(entree)).href + "/", model: "medium", output: { format: "image/png", type: "foreground" } })).arrayBuffer());
for (const a of process.argv.slice(2)) {
  const [nom, r] = a.split("="); const [src, g, h, d, b, genou, raccord = genou] = r.split(",").map((x, n) => (n ? Number(x) : x));
  const f = `data/images/${src}.png`; const { width: w, height: t } = await sharp(f).metadata();
  const base = await sharp(f).extract({ left: Math.round(w * g), top: Math.round(t * h), width: Math.round(w * (d - g)), height: Math.round(t * (b - h)) }).resize({ height: H }).removeAlpha().png().toBuffer();
  const { data, info } = await sharp(await detourer(base)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (genou) {
    const y0 = Math.round((H * (genou - h)) / (b - h)), y1 = Math.round((H * (raccord - genou)) / (b - h)), hauteur = H - y0, W = info.width;
    const jambes = await detourer(await sharp(base).extract({ left: 0, top: y0, width: W, height: hauteur }).png().toBuffer());
    const j = await sharp(jambes).ensureAlpha().raw().toBuffer();
    // Fondu sur 60 px entre les deux détourages, puis les jambes seules.
    for (let y = 0; y < hauteur; y++) for (let x = 0; x < W; x++) {
      const p = ((y + y0) * W + x) * 4, q = (y * W + x) * 4, m = Math.max(0, Math.min(1, (y - y1) / 60));
      if (j[q + 3] * m > data[p + 3] * (1 - m)) for (let k = 0; k < 3; k++) data[p + k] = j[q + k];
      data[p + 3] = Math.round(data[p + 3] * (1 - m) + j[q + 3] * m);
    }
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(`data/detoure/${nom}.png`);
  console.log(nom);
}
