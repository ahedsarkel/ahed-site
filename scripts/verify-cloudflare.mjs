import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { chromium, expect } from "@playwright/test";
import { unzipSync } from "fflate";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const STATIC_ROOT = path.join(ROOT, "cloudflare-upload");
const ARTIFACTS = path.join(ROOT, "artifacts");
fs.mkdirSync(ARTIFACTS, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8", ".json": "application/json", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".ttf": "font/ttf", ".woff2": "font/woff2", ".zip": "application/zip",
};

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\//, "");
  const file = path.resolve(STATIC_ROOT, relative);
  if (!file.startsWith(STATIC_ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404); res.end("Not found"); return;
  }
  res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(4174, "127.0.0.1", resolve));

let browser;
try {
  browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ignoreHTTPSErrors: true, acceptDownloads: true, permissions: ["clipboard-read", "clipboard-write"] });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });

  // Keep external services deterministic for local verification; live endpoints are unchanged in the app.
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.hostname === "docs.google.com") {
      return route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "text/javascript" }, body: 'google.visualization.Query.setResponse({"table":{"rows":[]}});' });
    }
    if (url.hostname === "dollar-rate.ahed-sarkel.workers.dev") {
      return route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "application/json" }, body: JSON.stringify({ buy: 141, sell: 142, updated: "2026-12-27T18:36:05.162Z", source: "https://sp-today.com/", currency: "SYP-new" }) });
    }
    if (request.resourceType() === "image" && !["127.0.0.1", "localhost"].includes(url.hostname)) {
      return route.fulfill({ status: 200, contentType: "image/png", body: fs.readFileSync(path.join(STATIC_ROOT, "assets/Senseye_logo_horizontal_color.png")) });
    }
    return route.continue();
  });

  await page.goto("http://127.0.0.1:4174/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toContainText("شريكك التقني الموثوق");
  await expect(page.locator("#products article")).toHaveCount(36, { timeout: 15000 });
  await expect(page.locator("#products")).toContainText("810");
  await page.screenshot({ path: path.join(ARTIFACTS, "senseye-cloudflare-desktop.png") });

  await page.getByRole("button", { name: "خطة التحديث المجانية", exact: true }).click();
  await expect(page.getByRole("heading", { name: "حزمة Cloudflare جاهزة للرفع — بدون TypeScript" })).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "تنزيل حزمة Cloudflare الجاهزة (.zip)", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("senseye-cloudflare.zip");
  const downloadedZip = path.join(ARTIFACTS, "senseye-cloudflare-browser.zip");
  await download.saveAs(downloadedZip);
  const zipFiles = unzipSync(fs.readFileSync(downloadedZip));
  expect(Object.keys(zipFiles)).toContain("index.html");
  expect(Object.keys(zipFiles).some((f) => /\.(ts|tsx)$/.test(f))).toBe(false);
  expect(JSON.parse(Buffer.from(zipFiles["products.json"]).toString()).products.length).toBe(810);
  expect(Object.keys(zipFiles)).toContain("assets/founder.webp");
  expect(Object.keys(zipFiles)).toContain("assets/lion.webp");

  await page.getByRole("button", { name: "Wrangler CLI", exact: true }).click();
  await expect(page.locator("pre")).toContainText("npx wrangler deploy");
  await page.getByRole("button", { name: "نسخ", exact: true }).click();
  await expect(page.getByRole("button", { name: "تم النسخ", exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("npx wrangler deploy");
  await page.screenshot({ path: path.join(ARTIFACTS, "senseye-cloudflare-guide.png") });
  await page.keyboard.press("Escape");

  await page.locator('#products input[type="search"]').fill("Dahua");
  await expect(page.locator("#products article").first()).toContainText("Dahua");
  await page.locator("#products article").first().getByRole("button", { name: "التفاصيل", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "أضف إلى السلة (1)", exact: true }).click();
  await page.getByRole("button", { name: /السلة \/ BOQ/ }).click();
  await expect(page.locator("aside")).toContainText("Dahua");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("senseye_cart") || "[]").length)).toBe(1);
  await page.getByRole("button", { name: "إفراغ", exact: true }).click();
  await expect(page.locator("aside")).toContainText("السلة فارغة حالياً");
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toContainText("Your Trusted Engineering Partner");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#products article")).toHaveCount(36, { timeout: 15000 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: path.join(ARTIFACTS, "senseye-cloudflare-mobile.png") });

  expect(errors, `Browser console errors: ${errors.join(" | ")}`).toEqual([]);
  console.log("PASS: standalone Cloudflare package runs without source files.");
  console.log("PASS: 810 products, search, details, persistent cart, and bilingual UI.");
  console.log("PASS: browser-generated ZIP has index.html at root and no TypeScript.");
  console.log("PASS: Wrangler instructions and clipboard copy work.");
  console.log("PASS: mobile layout has no horizontal overflow.");
  console.log("PASS: no runtime or console errors.");
} finally {
  await browser?.close();
  server.close();
}
