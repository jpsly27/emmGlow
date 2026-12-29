// Planche-contact d'une vidéo : node scripts/planche-video.mjs <ffmpeg> <dossier de sortie> <images par seconde> <vidéo...>
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
const [ff, sortie, ips, ...vids] = process.argv.slice(2);
await Promise.all(vids.map(async (v) => {
  const d = mkdtempSync(path.join(tmpdir(), "pl-"));
  execFileSync(ff, ["-v", "error", "-i", v, "-r", ips, "-s", "180x320", "-q:v", "4", path.join(d, "%03d.jpg")], { cwd: path.dirname(ff) });
  const f = readdirSync(d); const [C, L, H] = [11, 180, 340];
  await sharp({ create: { width: C * L, height: Math.ceil(f.length / C) * H, channels: 3, background: "#333" } }).composite(
    (await Promise.all(f.map(async (n, i) => [
      { input: path.join(d, n), left: (i % C) * L, top: Math.floor(i / C) * H + 20 },
      { input: Buffer.from(`<svg width="180" height="20"><text x="3" y="15" font-size="14" font-family="Arial" fill="#ff0">${(i / +ips).toFixed(1)}s</text></svg>`), left: (i % C) * L, top: Math.floor(i / C) * H },
    ]))).flat()).jpeg({ quality: 78 }).toFile(path.join(sortie, path.basename(v, ".mp4") + ".jpg"));
  rmSync(d, { recursive: true });
}));
