import React, { useState } from "react";
import { zipSync, strToU8 } from "fflate";
import { Check, CheckCircle2, CloudUpload, Copy, Download, ExternalLink, FolderOpen, Terminal, TriangleAlert } from "lucide-react";
import { Language } from "../types";

const DEPLOY_COMMANDS = "npm install\nnpm run build\nnpx wrangler login\nnpx wrangler deploy";
const PACKAGE_FILES = [
  "index.html", "products.json", "robots.txt", "sitemap.xml",
  "assets/Senseye_logo_horizontal_color.png", "assets/Senseye_logo_horizontal_reverse.png",
  "assets/Senseye_pattern_dark_seamless_tile_560.png", "assets/founder.webp", "assets/lion.webp",
  "assets/favicon-32.png", "assets/icon-192.png", "assets/Sansation_Regular.ttf", "assets/Sansation_Bold.ttf",
];
const PACKAGE_GUIDE = `SenSEyE Syria — Cloudflare static upload

1. Back up the current site.
2. Open Cloudflare > Workers & Pages > ahed-site.
3. Upload this ZIP, or extract it and upload its contents with index.html at the root.
4. Do not upload src/, node_modules/, package.json, or .ts/.tsx files.
5. Use Ctrl+F5 after deployment to refresh cached files.

Wrangler alternative (from the original project root):
${DEPLOY_COMMANDS}

Keep the separate SP-Today Worker unchanged: https://dollar-rate.ahed-sarkel.workers.dev/
`;

async function downloadStaticPackage(): Promise<void> {
  const entries = await Promise.all(PACKAGE_FILES.map(async (file) => {
    const response = await fetch(file, { cache: "no-store" });
    if (!response.ok) throw new Error(`Missing asset: ${file}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (file === "index.html") {
      const html = new TextDecoder().decode(bytes);
      if (/<script[^>]+src=["'](?:\.\/|\/)?src\//i.test(html)) throw new Error("Source files detected; use the production build.");
    }
    return [file, bytes] as const;
  }));
  const archive = zipSync({ ...Object.fromEntries(entries), "DEPLOY-AR.txt": strToU8(PACKAGE_GUIDE) }, { level: 6 });
  const url = URL.createObjectURL(new Blob([new Uint8Array(archive).buffer], { type: "application/zip" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "senseye-cloudflare.zip";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    return copied;
  }
}

export const DeploymentGuide: React.FC<{ lang: Language }> = ({ lang }) => {
  const [method, setMethod] = useState<"direct" | "wrangler">("direct");
  const [copied, setCopied] = useState(false);
  const [downloadState, setDownloadState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const isAr = lang === "ar";

  const handleCopy = async () => {
    if (await copyText(DEPLOY_COMMANDS)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownload = async () => {
    setDownloadState("loading");
    try {
      await downloadStaticPackage();
      setDownloadState("done");
    } catch {
      setDownloadState("error");
    }
  };

  return (
    <section className="rounded-2xl border-2 border-[#b7ebd0] bg-[#f3fcf7] p-4 sm:p-5" aria-label={isAr ? "دليل النشر على Cloudflare" : "Cloudflare deployment guide"}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#1FAF74] text-white flex items-center justify-center shrink-0">
            <CloudUpload className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-extrabold text-[#0A2540]">
              {isAr ? "حزمة Cloudflare جاهزة للرفع — بدون TypeScript" : "Cloudflare-ready package — no TypeScript"}
            </h4>
            <p className="text-xs text-[#526577] mt-1">
              {isAr
                ? "تم بناء الموقع مسبقاً. ارفع الحزمة الثابتة فقط؛ لا تحتاج إلى تشغيل بناء على Cloudflare."
                : "The site is prebuilt. Upload static assets only; Cloudflare does not need to build TypeScript."}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-[#15945F] border border-[#b7ebd0] text-[11px] font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isAr ? "810 منتجاً · الأصول محفوظة" : "810 products · assets preserved"}
        </span>
      </div>

      <button type="button" onClick={handleDownload} disabled={downloadState === "loading"} className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A2540] hover:bg-[#14508C] text-white text-sm font-bold transition cursor-pointer disabled:opacity-60">
        {downloadState === "done" ? <Check className="w-4 h-4 text-[#6ee7b7]" /> : <Download className="w-4 h-4 text-[#6ee7b7]" />}
        <span>{downloadState === "loading" ? (isAr ? "جارٍ تجهيز الحزمة..." : "Preparing ZIP...") : downloadState === "done" ? (isAr ? "تم التنزيل — تنزيل نسخة أخرى" : "Downloaded — download again") : (isAr ? "تنزيل حزمة Cloudflare الجاهزة (.zip)" : "Download Cloudflare-ready ZIP")}</span>
      </button>
      {downloadState === "error" && <p role="alert" className="mt-2 text-xs text-[#b34b4b]">{isAr ? "تعذر تجهيز الحزمة. أعد المحاولة أو استخدم ملف senseye-cloudflare.zip في جذر المشروع." : "Unable to prepare ZIP. Retry or use senseye-cloudflare.zip from the project root."}</p>}

      <div className="mt-4 inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white border border-[#dce7f0] text-xs font-bold" role="group" aria-label={isAr ? "طريقة النشر" : "Deployment method"}>
        <button type="button" onClick={() => setMethod("direct")} className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition cursor-pointer ${method === "direct" ? "bg-[#0A2540] text-white" : "text-[#0A2540] hover:bg-[#F2F7FB]"}`}>
          <FolderOpen className="w-3.5 h-3.5" />
          {isAr ? "رفع مباشر (بدون أوامر)" : "Direct Upload (no commands)"}
        </button>
        <button type="button" onClick={() => setMethod("wrangler")} className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition cursor-pointer ${method === "wrangler" ? "bg-[#0A2540] text-white" : "text-[#0A2540] hover:bg-[#F2F7FB]"}`}>
          <Terminal className="w-3.5 h-3.5" />
          Wrangler CLI
        </button>
      </div>

      {method === "direct" ? (
        <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#334658]">
          <ol className="space-y-2 list-decimal ps-5">
            <li>{isAr ? "نزّل الحزمة أعلاه. احتفظ بنسخة احتياطية من الموقع الحالي قبل الاستبدال." : "Download the package above. Back up your current site before replacing it."}</li>
            <li>{isAr ? <>افتح <strong>Cloudflare → Workers & Pages → ahed-site</strong> واختر رفع الملفات الثابتة (Upload assets / Upload your static files).</> : <>Open <strong>Cloudflare → Workers & Pages → ahed-site</strong> and choose Upload assets / Upload your static files.</>}</li>
            <li>{isAr ? <>ارفع ZIP مباشرة إذا كان مدعوماً، أو فك الضغط وارفع <strong>محتويات المجلد</strong>. يجب أن يكون <code className="font-en">index.html</code> في جذر الرفع.</> : <>Upload the ZIP directly if supported, or extract it and upload its <strong>contents</strong>. Keep <code className="font-en">index.html</code> at the upload root.</>}</li>
            <li>{isAr ? "انشر التحديث، ثم افتح الموقع في نافذة خاصة أو اضغط Ctrl+F5 لتجاوز الكاش." : "Deploy, then use a private window or Ctrl+F5 to bypass stale browser cache."}</li>
          </ol>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-en" dir="ltr">
            {["index.html", "products.json", "assets/", "robots.txt", "sitemap.xml"].map((file) => (
              <span key={file} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-[#dce7f0] text-[#0A2540]"><Check className="w-3 h-3 text-[#1FAF74]" />{file}</span>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#334658]">
          <p>{isAr ? <>من جذر المشروع الأصلي (وليس داخل ZIP)، نفّذ الأوامر التالية. ملف <code className="font-en">wrangler.jsonc</code> مضبوط على <strong>ahed-site</strong> ومجلد <strong>dist</strong> فقط.</> : <>Run these commands in the original project root, not inside the ZIP. <code className="font-en">wrangler.jsonc</code> points <strong>ahed-site</strong> to <strong>dist</strong> only.</>}</p>
          <div className="relative rounded-xl bg-[#061A2B] text-[#dce8f1] overflow-hidden" dir="ltr">
            <button type="button" onClick={handleCopy} className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[11px] font-bold cursor-pointer">
              {copied ? <Check className="w-3 h-3 text-[#6ee7b7]" /> : <Copy className="w-3 h-3" />}
              {copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}
            </button>
            <pre className="p-4 pt-10 text-xs font-en overflow-x-auto">{DEPLOY_COMMANDS}</pre>
          </div>
          <p className="text-[11px] text-[#647587]">{isAr ? "سجّل الدخول إلى حساب Cloudflare نفسه الذي يملك ahed-sarkel.workers.dev. للتجربة دون نشر: npx wrangler deploy --dry-run" : "Log in to the same Cloudflare account that owns ahed-sarkel.workers.dev. To validate without publishing: npx wrangler deploy --dry-run"}</p>
        </div>
      )}

      <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-[#fff8e8] border border-[#f0dfb7] text-[11px] sm:text-xs text-[#795e23]">
        <TriangleAlert className="w-4 h-4 shrink-0 mt-0.5" />
        <p>{isAr ? <>لا ترفع <strong>src</strong> أو ملفات <strong>.ts / .tsx</strong> أو <strong>package.json</strong> أو <strong>node_modules</strong>. خدمة سعر الصرف منفصلة: لا ترفع الحزمة على <span className="font-en">dollar-rate.ahed-sarkel.workers.dev</span>.</> : <>Do not upload <strong>src</strong>, <strong>.ts / .tsx</strong>, <strong>package.json</strong>, or <strong>node_modules</strong>. Keep the separate SP-Today Worker unchanged.</>}</p>
      </div>

      <a href="https://developers.cloudflare.com/workers/static-assets/get-started/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#14508C] hover:underline"><ExternalLink className="w-3.5 h-3.5" />{isAr ? "التوثيق الرسمي لنشر الملفات الثابتة على Cloudflare" : "Official Cloudflare static-assets documentation"}</a>
    </section>
  );
};
