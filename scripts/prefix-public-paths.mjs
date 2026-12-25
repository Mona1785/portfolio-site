/**
 * Used only by `npm run build:pages`, on GitHub's build machine.
 *
 * On the github.io address the site sits in a folder ("/portfolio-site"). Next.js
 * adds that folder to page links but not to files in public/, so this adds it to
 * every such path in src/. On the site's own domain there is no folder, and this
 * does nothing.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const base = (process.env.PAGES_BASE_PATH ?? "").replace(/\/$/, "");
if (!base) {
  console.log("No folder in the address, so paths stay as they are.");
  process.exit(0);
}
if (!process.env.CI) {
  console.error("This rewrites files in src/, so it only runs in CI.");
  process.exit(1);
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const entries = fs
  .readdirSync(path.join(root, "public"), { withFileTypes: true })
  .map((e) => e.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (e.isDirectory() ? "/" : ""));
const publicPath = new RegExp(`(["'\`(])/(?=(?:${entries.join("|")}))`, "g");

let changed = 0;
for (const file of fs.readdirSync(path.join(root, "src"), { recursive: true })) {
  if (!/\.(tsx?|css|json)$/.test(file)) continue;
  const full = path.join(root, "src", file);
  const before = fs.readFileSync(full, "utf8");
  const after = before.replace(publicPath, `$1${base}/`);
  if (after === before) continue;
  fs.writeFileSync(full, after);
  changed += 1;
}
console.log(`Added ${base} to file paths in ${changed} files.`);
