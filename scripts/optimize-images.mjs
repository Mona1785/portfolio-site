/**
 * Makes resized AVIF copies of every image path written in src/, so next/image
 * can serve plain files instead of using Vercel's metered Image Optimization.
 *
 * Runs before every `npm run build`. Images that are already done are skipped.
 * Run `npm run images` after adding or replacing an image.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outDir = path.join(publicDir, "optimized");
const manifestPath = path.join(root, "src", "lib", "image-manifest.json");

const { deviceSizes, imageSizes } = JSON.parse(
  fs.readFileSync(path.join(root, "image-sizes.json"), "utf8"),
);
const targetWidths = [...imageSizes, ...deviceSizes].sort((a, b) => a - b);
const avif = { quality: 68, effort: 4, chromaSubsampling: "4:4:4" };

const sources = new Set();
for (const file of fs.readdirSync(path.join(root, "src"), { recursive: true })) {
  if (!/\.tsx?$/.test(file)) continue;
  const code = fs.readFileSync(path.join(root, "src", file), "utf8");
  for (const [, src] of code.matchAll(
    /["'`](\/[^"'`\n]+\.(?:png|jpe?g|webp|avif))["'`]/g,
  )) {
    sources.add(src);
  }
}

fs.mkdirSync(outDir, { recursive: true });
const manifest = {};
const jobs = [];
const keep = new Set();

for (const src of [...sources].sort()) {
  const input = path.join(publicDir, src);
  if (!fs.existsSync(input)) {
    console.warn("Skipped, file not found:", src);
    continue;
  }
  const bytes = fs.readFileSync(input);
  const { width: fullWidth } = await sharp(bytes).metadata();
  const widths = targetWidths.filter((w) => w < fullWidth);
  if (widths.length < targetWidths.length) widths.push(fullWidth);

  const hash = createHash("sha256")
    .update(bytes)
    .update(JSON.stringify(avif))
    .digest("hex")
    .slice(0, 10);
  const slug = path
    .parse(src)
    .name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  const name = `${slug}-${hash}`;
  manifest[src] = { base: `/optimized/${name}`, widths };

  for (const width of widths) {
    const fileName = `${name}-${width}.avif`;
    if (keep.has(fileName)) continue;
    keep.add(fileName);
    const output = path.join(outDir, fileName);
    if (!fs.existsSync(output)) jobs.push({ input, output, width, fullWidth });
  }
}

async function run({ input, output, width, fullWidth }) {
  const temp = `${output}.tmp`;
  if (width === fullWidth && input.endsWith(".avif")) {
    // Already the right size and format, so avoid compressing it again.
    fs.copyFileSync(input, temp);
  } else {
    await sharp(input).rotate().resize({ width }).avif(avif).toFile(temp);
  }
  fs.renameSync(temp, output);
}

sharp.concurrency(1);
const total = jobs.length;
await Promise.all(
  Array.from({ length: os.availableParallelism() }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await run(job);
  }),
);

for (const file of fs.readdirSync(outDir)) {
  if (!keep.has(file)) fs.unlinkSync(path.join(outDir, file));
}
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Images ready: ${keep.size} files, ${total} newly made.`);
