// Extrait des images des vidéos. Usage : node scripts/extraire.mjs <ffmpeg> <nom=video@seconde ...>
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
const run = promisify(execFile);
const [ff, ...l] = process.argv.slice(2);
const file = [...l];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (file.length) {
    const [nom, v, t] = file.shift().split(/[=@]/);
    await run(ff, ["-y", "-v", "error", "-ss", t, "-i", path.resolve(`data/tiktok/emmglow-${v}.mp4`), "-frames:v", "1", path.resolve(`data/images/${nom}.png`)], { cwd: path.dirname(ff) });
  }
}));
