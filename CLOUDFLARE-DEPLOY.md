# SenSEyE Syria — رفع التحديث على Cloudflare بدون TypeScript

## السبب والحل

رسالة `This uploader does not yet support projects that require a build process. TypeScript files were found. Please use wrangler deploy instead for full feature support.` تعني أن أداة الرفع اكتشفت ملفات المصدر `.ts` أو `.tsx` داخل الحزمة التي رفعتها. هذه الملفات مخصصة للتطوير فقط، وليست ملفات الموقع المنشور.

**لا ترفع مجلد المشروع الأصلي، ولا مجلد `src`، ولا `package.json` أو `vite.config.ts`.**

التحديث جاهز كملفات ثابتة فقط: HTML واحد مدمج فيه JavaScript وCSS، مع مجلد `assets` و`products.json` وملفات SEO. لا يلزم Cloudflare تشغيل React أو بناء TypeScript على الخادم.

## الخيار 1 — الرفع المباشر (بدون أوامر، موصى به)

1. نزّل ملف `senseye-cloudflare.zip` من زر **تنزيل حزمة Cloudflare** في نافذة **خطة التحديث المجانية** داخل الموقع، أو استخدم الملف الموجود في جذر المشروع.
2. احتفظ بنسخة احتياطية من الملفات الحالية قبل الاستبدال.
3. افتح حساب Cloudflare الذي يستضيف `ahed-site.ahed-sarkel.workers.dev`.
4. افتح **Workers & Pages** ثم مشروع **ahed-site**. اختر **Create deployment / Upload assets** (أو **Upload your static files** حسب واجهة حسابك).
5. ارفع ملف `senseye-cloudflare.zip` مباشرة إذا كانت أداة الرفع تقبل ZIP. أو فك الضغط وارفع **محتويات مجلد `cloudflare-upload`**؛ يجب أن يكون `index.html` في الجذر، وليس داخل مجلد آخر باسم `dist` أو `src`.
6. تأكد من وجود الملفات التالية في قائمة الرفع:

   - `index.html` — الموقع الكامل مع JavaScript وCSS المدمجين
   - `products.json` — كتالوج الـ 810 منتجات الاحتياطي
   - `assets/` — الشعارات الأصلية، خطوط Sansation، `founder.webp` و`lion.webp`
   - `robots.txt`
   - `sitemap.xml`
   - `DEPLOY-AR.txt` — دليل الرفع (اختياري)

7. انشر التحديث وافتح الموقع في نافذة خاصة أو استخدم `Ctrl+F5` لتجاوز الكاش.

**مهم:** إذا كانت واجهة المشروع تعرض فقط محرر الكود ولا تعرض خيار رفع الملفات، استخدم الخيار 2 أدناه على نفس المشروع `ahed-site`. لا تنشئ مشروعاً جديداً عشوائياً، لأن ذلك قد يغير رابط الموقع.

## الخيار 2 — النشر عبر Wrangler (نفس الرابط الحالي)

يعمل هذا الخيار من مجلد المشروع الأصلي، وليس من داخل ZIP. ملف `wrangler.jsonc` الجاهز يستخدم الاسم `ahed-site` ويشير إلى `./dist`، ولا يتضمن أي `main` أو Worker TypeScript.

يجب تثبيت Node.js 20 أو أحدث (يفضل أحدث إصدار LTS). من جذر المشروع:

```bash
npm install
npm run build
node scripts/package-cloudflare.mjs
npx wrangler login
npx wrangler deploy
```

بعد تسجيل الدخول اختر حساب Cloudflare نفسه الذي يملك نطاق `ahed-sarkel.workers.dev`. سيُرفع محتوى `dist` فقط. لا ترفع مشروع الموقع إلى خدمة سعر الصرف `dollar-rate.ahed-sarkel.workers.dev`؛ إنها خدمة منفصلة ويجب أن تبقى كما هي.

لإعادة توليد الحزمة مباشرة بأمر واحد:

```bash
node scripts/package-cloudflare.mjs --build
```

للتحقق من إعدادات النشر دون إرسال أي شيء إلى حسابك:

```bash
npx wrangler deploy --dry-run
```

## ما الذي تتضمنه الحزمة؟

- موقع React مبني مسبقاً: **JavaScript وCSS مدمجان داخل `index.html`**.
- كتالوج احتياطي كامل: **810 منتجات**.
- جميع الأصول الأصلية: الشعار الملون والمعكوس، صور المؤسس والأسد، الأيقونات والخطوط.
- ربط Google Sheets كما هو: spreadsheet ID وأسماء الأوراق الـ 26 محفوظة.
- خدمة SP-Today كما هي: `https://dollar-rate.ahed-sarkel.workers.dev/` مع التخزين المؤقت لمدة 6 ساعات.
- `robots.txt` و`sitemap.xml` وبيانات SEO المهيكلة.
- لا توجد ملفات `.ts` أو `.tsx`، ولا `src` أو `node_modules` أو `package.json` في حزمة الرفع.

## فحص بعد النشر

- افتح `https://ahed-site.ahed-sarkel.workers.dev/`.
- افتح `https://ahed-site.ahed-sarkel.workers.dev/products.json` وتأكد أن الملف يعرض 810 منتجات.
- افتح `/assets/founder.webp` و`/assets/lion.webp` وتأكد من ظهور الصور.
- افتح `/robots.txt` و`/sitemap.xml`.
- جرّب البحث في الكتالوج، التفاصيل، إضافة منتج إلى السلة، تعديل الكمية، طلب واتساب، وتحديث سعر الصرف.
- إن ظهر الموقع القديم، استخدم `Ctrl+F5` أو نافذة خاصة. إن ظهرت صفحة 404، تحقق من وجود `index.html` في جذر الملفات المرفوعة وليس داخل مجلد متداخل.

## إعدادات البناء إذا اخترت الربط مع Git بدلاً من الرفع اليدوي

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Deploy command: `npx wrangler deploy`
- Root directory: جذر المشروع الذي يحتوي `package.json` و`wrangler.jsonc`

لا تحتاج إلى خطة مدفوعة أو دومين جديد. رابط الموقع الحالي والروابط الخارجية محفوظة.

## التوثيق الرسمي

- https://developers.cloudflare.com/workers/static-assets/get-started/
- https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy
- https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
