// Planche-contact : node scripts/planche.mjs <sortie.jpg> <images...>
import sharp from "sharp";
import path from "node:path";
const [o, ...f] = process.argv.slice(2); const [C, L, H] = [10, 196, 368];
await sharp({ create: { width: C * L, height: Math.ceil(f.length / C) * H, channels: 3, background: "#555" } }).composite((await Promise.all(f.map(async (n, i) => [
  { input: await sharp(n).resize(L - 4, H - 24, { fit: "contain", background: "#777" }).png().toBuffer(), left: (i % C) * L, top: Math.floor(i / C) * H + 20 },
  { input: Buffer.from(`<svg width="190" height="20"><text x="2" y="15" font-size="13" font-family="Arial" fill="#ff0">${path.basename(n).replace(/\.\w+$/, "")}</text></svg>`), left: (i % C) * L, top: Math.floor(i / C) * H },
]))).flat()).jpeg({ quality: 84 }).toFile(o);
