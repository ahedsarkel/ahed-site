import type { Product } from "../types";

/* ========== 1) تنظيف النص (عربي + إنكليزي) ========== */

export function normalizeText(text: string): string {
  return (text || "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // حركات وتطويل
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s.+-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toWords(text: string): string[] {
  return normalizeText(text)
    .split(" ")
    .map((w) => w.replace(/^[.+-]+|[.+-]+$/g, ""))
    .filter(Boolean);
}

/* ========== 2) كلمات تُتجاهل ========== */

const STOPWORDS = new Set(
  [
    "في", "من", "على", "الي", "عن", "مع", "او", "و", "ل",
    "بدي", "بدك", "بدنا", "ابي", "عندي", "عندنا", "عندكم",
    "شي", "يعني", "هل", "لو", "اريد", "نريد", "ممكن", "محتاج", "محتاجه",
    "بيت", "البيت", "منزل", "دار", "مكان", "مشروع", "شركة",
    "for", "the", "a", "an", "and", "or", "of", "with", "to", "in", "on",
    "need", "want", "me", "my", "is", "are",
  ].map(normalizeText)
);

/* ========== 3) المرادفات ========== */
// كل سطر مجموعة كلمات بتعني نفس الشي. عدّل أو زيد براحتك.

const SYNONYM_GROUPS: string[][] = [
  // أنواع الأجهزة
  ["كاميرا", "كاميرات", "كاميره", "كاميرا مراقبة", "camera", "cameras", "cctv", "ip camera", "cam"],
  ["مسجل", "مسجل فيديو", "nvr", "dvr", "xvr", "recorder"],
  ["سويتش", "سويج", "switch", "network switch"],
  ["راوتر", "موجه", "router"],
  ["نقطة وصول", "access point", "ap", "واي فاي", "wifi", "wi-fi", "wireless", "لاسلكي"],
  ["بصمة", "بصمه", "fingerprint", "biometric", "zkteco", "حضور", "attendance"],
  ["قفل", "lock", "access control", "تحكم بالدخول", "باب", "door"],
  ["انذار", "انذار", "alarm", "sensor", "حساس", "كاشف", "detector"],
  ["بطارية", "بطاريه", "battery", "ups"],
  ["كيبل", "كابل", "cable", "utp", "cat6"],
  ["فايبر", "fiber", "fibre", "optical"],
  ["تتبع", "تعقب", "gps", "tracker", "tracking", "vehicle", "مركبة", "سيارة"],

  // الاستخدام والبيئة
  ["ليلية", "ليليه", "ليلي", "ليل", "night", "night vision", "infrared", "ir", "starlight"],
  ["خارجية", "خارجيه", "خارجي", "خارج", "outdoor", "ip67", "ip66", "waterproof", "مقاومة للماء"],
  ["داخلية", "داخليه", "داخلي", "داخل", "indoor", "dome"],
  ["متحركة", "متحركه", "متحرك", "ptz"],
  ["بوي", "poe", "power over ethernet"],
  ["ميجابكسل", "megapixel", "mp"],

  // الماركات (بالعربي والإنكليزي وأخطاء شائعة)
  ["dahua", "داهوا", "دهوا"],
  ["hikvision", "hik vision", "hik", "هيكفيجن", "هيك فيجن"],
  ["mikrotik", "ميكروتيك", "ميكروتك", "mikrotek"],
  ["planet", "بلانت", "بلانيت"],
  ["zkteco", "zk teco", "زد كي تيكو", "زيكو"],
  ["teltonika", "تلتونيكا"],
  ["ubiquiti", "unifi", "يوبيكويتي"],
  ["tp-link", "tplink", "tp link", "تي بي لينك"],
  ["ezviz", "ايزفيز"],
];

const SYNONYMS = new Map<string, Set<string>>();
for (const group of SYNONYM_GROUPS) {
  const terms = group.map(normalizeText).filter(Boolean);
  for (const term of terms) {
    const set = SYNONYMS.get(term) ?? new Set<string>();
    terms.forEach((t) => set.add(t));
    SYNONYMS.set(term, set);
  }
}

/* ========== 4) تحمّل الأخطاء الإملائية ========== */

function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const d: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );
  for (let i = 0; i <= m; i++) d[i][0] = i;
  for (let j = 0; j <= n; j++) d[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      // تبديل حرفين متجاورين (dahau -> dahua)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[m][n];
}

function fuzzyIn(term: string, words: string[]): boolean {
  if (term.length < 5) return false;
  const maxDist = term.length >= 8 ? 2 : 1;
  return words.some(
    (w) =>
      Math.abs(w.length - term.length) <= maxDist &&
      editDistance(term, w) <= maxDist
  );
}

function findSynonymKeys(token: string): string[] {
  if (token.length < 5) return [];
  const maxDist = token.length >= 8 ? 2 : 1;
  const keys: string[] = [];
  for (const key of SYNONYMS.keys()) {
    if (key.length < 5) continue;
    if (Math.abs(key.length - token.length) > maxDist) continue;
    if (editDistance(token, key) <= maxDist) keys.push(key);
  }
  return keys;
}

/* ========== 5) تحليل الاستعلام ========== */

// كل عنصر = قائمة بدائل لنفس الكلمة (الكلمة نفسها + مرادفاتها)
export function parseQuery(query: string): string[][] {
  const parsed: string[][] = [];

  for (const token of toWords(query)) {
    const variants = new Set<string>([token]);
    // شيل حرف الجر من أول الكلمة: "لخارج" ← "خارج"
    if (/^[ولب]/.test(token) && token.length > 3) variants.add(token.slice(1));
    // شيل "ال": "الكاميرا" ← "كاميرا"
    if (token.startsWith("ال") && token.length > 4) variants.add(token.slice(2));

    const alternatives = new Set<string>();
    for (const variant of variants) {
      if (STOPWORDS.has(variant)) continue;
      alternatives.add(variant);
      const keys = SYNONYMS.has(variant) ? [variant] : findSynonymKeys(variant);
      for (const key of keys) {
        SYNONYMS.get(key)?.forEach((term) => alternatives.add(term));
      }
    }

    if (alternatives.size > 0) parsed.push([...alternatives]);
  }

  return parsed;
}

/* ========== 6) حساب درجة المنتج ========== */

function termIn(term: string, text: string, words: string[]): boolean {
  // الكلمات القصيرة (ir, ap, poe...) لازم تنطبق على كلمة كاملة
  if (term.length <= 3) return words.includes(term);
  return text.includes(term);
}

// يرجع 0 إذا ما في تطابق لأي كلمة من الاستعلام (المنتج ما بينعرض)
// الدرجة الأعلى = تطابق بالماركة أو الموديل
export function scoreProduct(product: Product, queryTokens: string[][]): number {
  if (queryTokens.length === 0) return 0;

  const highText = normalizeText(
    [product.brand, product.model].filter(Boolean).join(" ")
  );
  const lowText = normalizeText(
    [product.description, product.specs, product.category, product.note]
      .filter(Boolean)
      .join(" ")
  );
  const highWords = toWords(highText);
  const lowWords = toWords(lowText);

  let total = 0;
  for (const alternatives of queryTokens) {
    let best = 0;

    for (const term of alternatives) {
      if (termIn(term, highText, highWords)) {
        best = 3;
        break;
      }
      if (termIn(term, lowText, lowWords)) best = Math.max(best, 1);
    }

    // إذا ما انلقى تطابق دقيق، جرّب تحمّل الأخطاء
    if (best === 0) {
      for (const term of alternatives) {
        if (fuzzyIn(term, highWords)) {
          best = 2;
          break;
        }
        if (fuzzyIn(term, lowWords)) best = Math.max(best, 0.5);
      }
    }

    if (best === 0) return 0;
    total += best;
  }

  return total;
}