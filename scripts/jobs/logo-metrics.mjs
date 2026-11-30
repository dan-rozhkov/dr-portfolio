// Measures every logo in src/data/job-logos.json and writes back its `weight`: the share of
// its box covered by ink. JobCard sizes logos from `weight` and `ratio` (width / height of the
// trimmed file, set by hand), so a thin wordmark and a solid square mark look the same size.
// Run after adding a logo: npm run logos:jobs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const path = join(root, "src/data/job-logos.json");
const logos = JSON.parse(readFileSync(path, "utf8"));

for (const logo of Object.values(logos)) {
  const { data, info } = await sharp(join(root, "public", logo.src), {
    density: 150,
    limitInputPixels: false,
  })
    .resize({ height: 200 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let ink = 0;
  for (let i = 0; i < data.length; i += 4) {
    // Light pixels show the card background through them, so they don't count as ink.
    const lum = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
    ink += (data[i + 3] / 255) * (1 - lum * 0.9);
  }
  logo.weight = +(ink / (info.width * info.height)).toFixed(2);
}

writeFileSync(path, JSON.stringify(logos, null, 2) + "\n");
console.log(`logos:jobs measured ${Object.keys(logos).length} logos`);
