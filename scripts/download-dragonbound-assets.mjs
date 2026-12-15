import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = "apps/client/src/core/constants/dragonboundAvatarCatalog.ts";
const catalog = await readFile(catalogPath, "utf8");
const match = catalog.match(/export const DRAGONBOUND_AVATARS: DragonboundAvatarItem\[\] = ([\s\S]*?);\nexport const DRAGONBOUND_AVATAR_CATEGORIES/);
if (!match) throw new Error("Could not parse the Dragonbound avatar catalog.");
const items = JSON.parse(match[1]);
const uniqueFiles = [...new Set(items.map(item => item.src.split("/").pop()))];
const outputDir = "apps/client/public/sprites/avatars/dragonbound";
await mkdir(outputDir, { recursive: true });
let completed = 0;
const missing = [];
const workers = Array.from({ length: 12 }, async () => {
  while (uniqueFiles.length) {
    const filename = uniqueFiles.pop();
    if (!filename) return;
    const destination = path.join(outputDir, filename);
    try { await access(destination); completed++; continue; } catch {}
    const url = "https://raw.githubusercontent.com/sdykae/Dragonbound-Clone/master/client/static/images/avatars/" + filename;
    let lastError;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await fetch(url);
        if (response.status === 404) {
          missing.push(filename);
          break;
        }
        if (!response.ok) throw new Error("HTTP " + response.status + " for " + filename);
        const bytes = Buffer.from(await response.arrayBuffer());
        if (bytes.length < 64) throw new Error("Invalid image payload for " + filename);
        await writeFile(destination, bytes);
        completed++;
        break;
      } catch (error) {
        lastError = error;
        if (attempt === 3) throw lastError;
        await new Promise(resolve => setTimeout(resolve, attempt * 700));
      }
    }
  }
});
await Promise.all(workers);
console.log("Downloaded " + completed + " original avatar sprites into the local Pages bundle.");
if (missing.length) console.warn("Source index references " + missing.length + " PNGs that are absent from the public repository: " + missing.join(", "));
