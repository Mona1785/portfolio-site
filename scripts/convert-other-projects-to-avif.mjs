import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const dir = path.join(root, "public", "other-projects");

/** @type {Array<[string, string]>} */
const jobs = [
  ["Gaia_1_website_design.png", "gaia-1-website-design.avif"],
  ["FreaknFast.png", "freakn-fast.avif"],
  ["SmartaWork_web_design.png", "smarta-work-web.avif"],
  ["FWIW.png", "fwiw.avif"],
  ["Gaia_2_ebook.png", "gaia-2-ebook.avif"],
  ["Chaashni.png", "chaashni.avif"],
  ["FundFluent.png", "fundfluent.avif"],
];

for (const [input, output] of jobs) {
  const inPath = path.join(dir, input);
  const outPath = path.join(dir, output);
  if (!fs.existsSync(inPath)) {
    console.error("Missing input:", inPath);
    process.exit(1);
  }
  await sharp(inPath)
    .avif({ quality: 68, effort: 5, chromaSubsampling: "4:4:4" })
    .toFile(outPath);
  console.log("Wrote", output);
}

for (const [input] of jobs) {
  const inPath = path.join(dir, input);
  fs.unlinkSync(inPath);
  console.log("Removed", input);
}
