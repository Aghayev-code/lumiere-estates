// Compares assets/source/ with assets/manifest.json. Originals may be PNG or JPEG under the same name.
// Usage: node scripts/check-images.mjs   Exit code 1 if anything is missing or unusable.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../assets/', import.meta.url);
const { project, assets } = JSON.parse(readFileSync(new URL('manifest.json', root), 'utf8'));
const jpg = (file) => file.replace(/\.png$/, '.jpg');
const expected = new Set(assets.flatMap((a) => [a.file, jpg(a.file)]));
let bad = 0;

for (const { file, ratio } of assets) {
  const url = [file, jpg(file)].map((f) => new URL(`source/${f}`, root)).find(existsSync);
  let note;
  if (!url) note = 'MISSING';
  else {
    const meta = await sharp(fileURLToPath(url)).metadata().catch(() => null);
    if (!meta) note = 'NOT AN IMAGE';
    else {
      const { width: w, height: h } = meta;
      const [rw, rh] = ratio.split(':').map(Number);
      const crop = 1 - Math.min(w / h / (rw / rh), rw / rh / (w / h));
      const warnings = [];
      if (crop > 0.01) warnings.push(`needs ${Math.round(crop * 100)}% crop to ${ratio}`);
      const min = ratio === '16:9' ? 2400 : 1200;
      if (w < min && !(ratio === '2:3' && w >= 1000)) warnings.push(`only ${w}px wide, may look soft`);
      console.log(`${warnings.length ? 'WARN' : 'OK  '}  ${file}  ${w}x${h}  ${warnings.join('; ')}`);
      continue;
    }
  }
  bad++;
  console.log(`FAIL  ${file}  ${note}`);
}
for (const f of readdirSync(fileURLToPath(new URL('source/', root))))
  if (!f.startsWith('.') && !expected.has(f)) console.log(`WARN  ${f}  not in the manifest, check the filename`);

console.log(`\n${project}: ${assets.length - bad} of ${assets.length} images ready.`);
process.exitCode = bad ? 1 : 0;
