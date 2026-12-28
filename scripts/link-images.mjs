// Copies the photographs that the link build uses: the 800px and the largest WebP of each.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

mkdirSync("build/link/img", { recursive: true });
for (const [name, { widths }] of Object.entries(JSON.parse(readFileSync("app/data/images.json", "utf8"))))
  for (const w of widths) if (w === 800 || w === widths.at(-1)) copyFileSync(`public/img/${name}-${w}.webp`, `build/link/img/${name}-${w}.webp`);
