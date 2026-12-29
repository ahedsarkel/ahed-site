import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { zipSync, unzipSync } from "fflate";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const DIST = path.join(ROOT, "dist");
const OUTPUT = path.join(ROOT, "cloudflare-upload");
const ZIP_NAME = "senseye-cloudflare.zip";
const REQUIRED_ASSETS = [
  "Senseye_logo_horizontal_color.png",
  "Senseye_logo_horizontal_reverse.png",
  "Senseye_pattern_dark_seamless_tile_560.png",
  "founder.webp",
  "lion.webp",
  "favicon-32.png",
  "icon-192.png",
  "Sansation_Regular.ttf",
  "Sansation_Bold.ttf",
];
const STATIC_EXTENSIONS = new Set([
  ".html", ".css", ".js", ".mjs", ".json", ".txt", ".xml", ".svg",
  ".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".ico", ".ttf",
  ".woff", ".woff2", ".otf", ".webmanifest", ".pdf", ".mp4", ".webm",
]);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function walk(directory, prefix = "") {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) return walk(path.join(directory, entry.name), relative);
    if (entry.isFile()) return [relative];
    return [];
  });
}

function includeFile(relative) {
  const parts = relative.split("/");
  if (parts.some((p) => ["node_modules", "src", "downloads", ".git", ".wrangler"].includes(p))) return false;
  if (/\.(?:ts|tsx|mts|cts|map|zip)$/i.test(relative)) return false;
  if (["package.json", "package-lock.json", "tsconfig.json", "vite.config.ts", "wrangler.jsonc"].includes(parts.at(-1))) return false;
  if (["_headers", "_redirects"].includes(parts.at(-1))) return true;
  return STATIC_EXTENSIONS.has(path.extname(relative).toLowerCase());
}

// Optional: node scripts/package-cloudflare.mjs --build
if (process.argv.includes("--build")) {
  const result = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", ["run", "build"], {
    cwd: ROOT,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) process.exit(result.status || 1);
}

assert(fs.existsSync(path.join(DIST, "index.html")), "Run npm run build first: dist/index.html was not found.");

const html = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
assert(html.includes('id="root"'), "The production HTML is missing the React root element.");
assert(!/<script[^>]+src=["'](?:\.\/|\/)?src\//i.test(html), "The output still references source TypeScript. Upload dist, not src.");
assert(!/\b(?:src|href)=["'](?:\.\/|\/)?src\/[^"']+\.(?:ts|tsx)/i.test(html), "The output contains a TypeScript asset reference.");
assert(html.includes("<script") && html.includes("<style"), "JavaScript and CSS must be bundled in index.html.");

for (const filename of ["products.json", "robots.txt", "sitemap.xml"]) {
  assert(fs.existsSync(path.join(DIST, filename)), `Missing production file: ${filename}`);
}
for (const filename of REQUIRED_ASSETS) {
  const file = path.join(DIST, "assets", filename);
  assert(fs.existsSync(file) && fs.statSync(file).size > 0, `Missing original asset: assets/${filename}`);
}

const catalog = JSON.parse(fs.readFileSync(path.join(DIST, "products.json"), "utf8"));
assert(Array.isArray(catalog.products) && catalog.products.length >= 810, "The 810-product fallback catalog must remain intact.");
assert(catalog.products.every((p) => typeof p.model === "string" && typeof p.category === "string"), "Invalid product data found.");

const files = walk(DIST).filter(includeFile).sort();
assert(files.length >= 13, "The upload package is incomplete.");
assert(!files.some((f) => /\.(?:ts|tsx|mts|cts)$/i.test(f)), "TypeScript files must never be uploaded to the static uploader.");
assert(!files.some((f) => f === "package.json" || f === "wrangler.jsonc"), "Project configuration must not be included in the static upload.");

fs.rmSync(OUTPUT, { recursive: true, force: true });
fs.mkdirSync(OUTPUT, { recursive: true });
for (const relative of files) {
  const destination = path.join(OUTPUT, relative);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(DIST, relative), destination);
}

const guide = path.join(ROOT, "CLOUDFLARE-DEPLOY.md");
if (fs.existsSync(guide)) fs.copyFileSync(guide, path.join(OUTPUT, "DEPLOY-AR.txt"));

const archiveFiles = Object.fromEntries(
  walk(OUTPUT).sort().map((relative) => [relative, fs.readFileSync(path.join(OUTPUT, relative))])
);
const archive = zipSync(archiveFiles, { level: 6 });
assert(Buffer.from(archive).length < 25 * 1024 * 1024, "The static archive exceeds Cloudflare's per-file limit.");

// Verify archive integrity and confirm index.html is at the ZIP root, not nested.
const extracted = unzipSync(archive);
assert(Object.hasOwn(extracted, "index.html"), "index.html must be at the ZIP root.");
assert(!Object.keys(extracted).some((f) => /\.(?:ts|tsx|mts|cts)$/i.test(f)), "Archive contains TypeScript source files.");
assert(Buffer.from(extracted["index.html"]).equals(fs.readFileSync(path.join(DIST, "index.html"))), "The archive HTML differs from the production build.");
assert(Buffer.from(extracted["products.json"]).equals(fs.readFileSync(path.join(DIST, "products.json"))), "The archive catalog differs from the verified fallback.");

fs.writeFileSync(path.join(ROOT, ZIP_NAME), archive);

console.log("\nCloudflare static upload package verified successfully.");
console.log(`  Upload folder: cloudflare-upload/`);
console.log(`  Upload ZIP:    ${ZIP_NAME}`);
console.log("  Download:      site guide button or project-root ZIP");
console.log(`  Files:         ${Object.keys(archiveFiles).length}`);
console.log(`  Products:      ${catalog.products.length}`);
console.log(`  ZIP size:      ${(archive.length / 1024).toFixed(1)} KiB`);
console.log("  TypeScript:    none (.ts / .tsx excluded)");
console.log("  Source refs:   none (JavaScript & CSS bundled into index.html)");
console.log("\nUpload only cloudflare-upload/ contents or senseye-cloudflare.zip, never src/ or the project root.\n");
