// Détoure les robes ÉCLAT de la vitrine. DETOURAGE = package.json d'un projet qui a @imgly/background-removal-node.
// Usage : node scripts/detourer.mjs <couleur=image,gauche,haut,droite,bas ...> (bornes en fractions de l'image)
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";
const entree = createRequire(process.env.DETOURAGE).resolve("@imgly/background-removal-node");
const { removeBackground } = await import(pathToFileURL(entree).href);
const sharp = createRequire(entree)("sharp");
for (const a of process.argv.slice(2)) {
  const [nom, r] = a.split("="); const [src, g, h, d, b] = r.split(",");
  const f = `data/images/${src}.png`; const { width: w, height: t } = await sharp(f).metadata();
  const png = await sharp(f).extract({ left: Math.round(w * g), top: Math.round(t * h), width: Math.round(w * (d - g)), height: Math.round(t * (b - h)) }).resize({ height: 1600 }).png().toBuffer();
  const o = await removeBackground(new Blob([png], { type: "image/png" }), { publicPath: pathToFileURL(path.dirname(entree)).href + "/", model: "medium", output: { format: "image/png", type: "foreground" } });
  await sharp(Buffer.from(await o.arrayBuffer())).png().toFile(`data/detoure/${nom}.png`);
  console.log(nom);
}
