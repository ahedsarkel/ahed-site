import { SITE_CONFIG } from "../config/siteConfig";
import {
  CartItem,
  CatalogSyncStatus,
  CurrencyMode,
  ExchangeRateState,
  Language,
  Product,
} from "../types";

const RATE_STORAGE_KEY = "senseye_rate";
const CART_STORAGE_KEY = "senseye_cart";
const CURRENCY_MODE_KEY = "senseye_currency_mode";

export function safeText(v: unknown): string {
  return String(v ?? "").trim();
}

export function safeUrl(value: unknown): string {
  const raw = safeText(value);
  if (!raw) return "";
  try {
    const u = new URL(raw, window.location.href);
    return ["https:", "http:"].includes(u.protocol) ? u.href : "";
  } catch {
    return "";
  }
}

export function imageUrl(value: unknown): string {
  const raw = safeText(value);
  if (!raw) return "";
  const drive = raw.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (drive) {
    return (
      "https://drive.google.com/uc?export=view&id=" +
      encodeURIComponent(drive[1])
    );
  }
  return safeUrl(raw);
}

export function parsePrice(value: unknown): number {
  const cleaned = safeText(value)
    .replace(/,/g, "")
    .replace(/[^\d.-]/g, "");
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function normalizeRate(value: unknown): number | null {
  let n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  if (n >= 8000 && n <= 35000) n = n / 100;
  return n;
}

export function formatSypValue(
  usdAmount: number,
  activeRate: number,
  mode: CurrencyMode = "syp-new",
  lang: Language = "ar"
): string {
  const multiplier = mode === "syp-old" ? activeRate * 100 : activeRate;
  const rounded = Math.round((Number(usdAmount) || 0) * multiplier);
  const formatted = rounded.toLocaleString("en-US");
  if (lang === "en") {
    return mode === "syp-old" ? `${formatted} Old SYP` : `${formatted} SYP`;
  }
  return mode === "syp-old" ? `${formatted} ل.س قديمة` : `${formatted} ل.س`;
}

interface CachedRatePayload {
  value: number;
  buy?: number;
  sell?: number;
  updatedAt?: string | null;
  sourceUrl?: string;
  time: number;
}

export function getInitialCachedRate(): ExchangeRateState {
  try {
    const raw = localStorage.getItem(RATE_STORAGE_KEY);
    if (raw) {
      const cached: CachedRatePayload = JSON.parse(raw);
      const val = normalizeRate(cached?.value);
      if (val) {
        const isFresh =
          Date.now() - (cached.time || 0) < SITE_CONFIG.cacheHours * 3600000;
        return {
          buy: normalizeRate(cached.buy) || Math.max(1, val - 1),
          sell: normalizeRate(cached.sell) || val,
          activeRate: normalizeRate(cached.sell) || val,
          updatedAt: cached.updatedAt || null,
          sourceUrl: cached.sourceUrl || SITE_CONFIG.spTodayUrl,
          status: isFresh ? "cached" : "loading",
          statusMessageAr: isFresh
            ? "آخر تحديث محفوظ من SP-Today · يتم التحقق المباشر"
            : "جارٍ التحديث المباشر من SP-Today...",
          statusMessageEn: isFresh
            ? "Cached SP-Today rate · verifying live feed"
            : "Fetching live SP-Today exchange rate...",
        };
      }
    }
  } catch {
    // ignore storage errors
  }

  return {
    buy: SITE_CONFIG.defaultRate - 1,
    sell: SITE_CONFIG.defaultRate,
    activeRate: SITE_CONFIG.defaultRate,
    updatedAt: null,
    sourceUrl: SITE_CONFIG.spTodayUrl,
    status: "loading",
    statusMessageAr: "جارٍ جلب سعر الصرف من SP-Today...",
    statusMessageEn: "Loading SP-Today live exchange rate...",
  };
}

export async function fetchExchangeRate(
  currentState: ExchangeRateState
): Promise<ExchangeRateState> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);
    const response = await fetch(SITE_CONFIG.rateUrl, {
      cache: "no-store",
      signal: controller.signal,
    });
    window.clearTimeout(timer);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    const buy = normalizeRate(data.buy);
    const sell = normalizeRate(data.sell);
    const active = sell ?? buy;
    if (!active) {
      throw new Error("Invalid rate payload");
    }

    const updatedAt = typeof data.updated === "string" ? data.updated : null;
    const sourceUrl = safeUrl(data.source) || SITE_CONFIG.spTodayUrl;

    const payload: CachedRatePayload = {
      value: active,
      buy: buy ?? active,
      sell: sell ?? active,
      updatedAt,
      sourceUrl,
      time: Date.now(),
    };

    try {
      localStorage.setItem(RATE_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }

    return {
      buy: buy ?? active,
      sell: sell ?? active,
      activeRate: active,
      updatedAt,
      sourceUrl,
      status: "live",
      statusMessageAr: "محدث مباشرة من نشرة الليرة اليوم (SP-Today)",
      statusMessageEn: "Live rate synced from SP-Today",
    };
  } catch {
    return {
      ...currentState,
      status: currentState.activeRate ? "fallback" : "fallback",
      statusMessageAr:
        "تعذر الاتصال المباشر الآن · نعرض آخر قيمة معتمدة من SP-Today",
      statusMessageEn: "Offline fallback · showing latest verified SP-Today rate",
    };
  }
}

function parseGviz(text: string): { table?: { rows?: Array<{ c?: Array<{ v?: unknown }> }> } } {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) {
    throw new Error("Unexpected Google Sheets response");
  }
  return JSON.parse(text.slice(start, end + 1));
}

function rowToProduct(
  row: { c?: Array<{ v?: unknown }> },
  category: string,
  rowIndex: number
): Product | null {
  const cells = row.c || [];
  const get = (i: number) =>
    cells[i] && cells[i].v != null ? safeText(cells[i].v) : "";

  if (get(0) === "الماركة" && get(1) === "الموديل") return null;

  const brand = get(0);
  const model = get(1);
  const description = get(2);
  const specs = get(3);
  const price = parsePrice(get(4));
  const img = imageUrl(get(5));
  const productUrl = safeUrl(get(6));
  const datasheet = safeUrl(get(7));
  const note = get(8);

  if (!brand && !model && !description && !img) return null;
  if ((model + " " + description).includes("منتجات المتجر")) return null;

  return {
    id: `${category}-${rowIndex + 2}`,
    category,
    brand,
    model,
    description,
    specs,
    price,
    img,
    productUrl,
    datasheet,
    note,
  };
}

async function fetchSingleSheet(sheetName: string): Promise<Product[]> {
  const url =
    "https://docs.google.com/spreadsheets/d/" +
    encodeURIComponent(SITE_CONFIG.sheetId) +
    "/gviz/tq?tqx=out:json&sheet=" +
    encodeURIComponent(sheetName);

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 14000);
  const response = await fetch(url, {
    cache: "no-store",
    signal: controller.signal,
  });
  window.clearTimeout(timer);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = parseGviz(await response.text());
  const rows = data.table?.rows || [];
  return rows
    .map((row, idx) => rowToProduct(row, sheetName, idx))
    .filter((item): item is Product => Boolean(item));
}

export async function loadProductsWithSync(
  onUpdate: (payload: {
    products: Product[];
    syncStatus: CatalogSyncStatus;
    messageAr: string;
    messageEn: string;
  }) => void
): Promise<void> {
  let localLoaded = false;
  let localProducts: Product[] = [];

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    const response = await fetch("products.json", {
      cache: "no-cache",
      signal: controller.signal,
    });
    window.clearTimeout(timer);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (Array.isArray(data.products) && data.products.length > 0) {
      localProducts = data.products.map((p: Partial<Product>, idx: number) => ({
        id: safeText(p.id) || `${safeText(p.category)}-${idx}`,
        category: safeText(p.category),
        brand: safeText(p.brand),
        model: safeText(p.model),
        description: safeText(p.description),
        specs: safeText(p.specs),
        price: parsePrice(p.price),
        img: imageUrl(p.img),
        productUrl: safeUrl(p.productUrl),
        datasheet: safeUrl(p.datasheet),
        note: safeText(p.note),
      }));
      localLoaded = true;
      onUpdate({
        products: localProducts,
        syncStatus: "local-ready",
        messageAr: `الكتالوج جاهز: ${localProducts.length} منتجاً · جارٍ التحقق من تحديث Google Sheets...`,
        messageEn: `Catalog ready: ${localProducts.length} products · checking Google Sheets updates...`,
      });
    }
  } catch (err) {
    console.warn("Local products.json unavailable, falling back to Google Sheets", err);
  }

  // Non-destructive live Google Sheets sync across all 26 tabs
  try {
    const all: Product[] = [];
    const failed: string[] = [];

    for (let i = 0; i < SITE_CONFIG.sheetNames.length; i += 5) {
      const batch = SITE_CONFIG.sheetNames.slice(i, i + 5);
      const results = await Promise.allSettled(
        batch.map((sheet) => fetchSingleSheet(sheet))
      );
      results.forEach((res, idx) => {
        if (res.status === "fulfilled") {
          all.push(...res.value);
        } else {
          failed.push(batch[idx]);
        }
      });
    }

    if (all.length > 0 && failed.length === 0) {
      onUpdate({
        products: all,
        syncStatus: "sheets-live",
        messageAr: `متزامن مباشرة مع Google Sheets: ${all.length} منتجاً محدثاً.`,
        messageEn: `Synced live with Google Sheets: ${all.length} updated products.`,
      });
    } else if (localLoaded) {
      onUpdate({
        products: localProducts,
        syncStatus: "local-ready",
        messageAr: `يعرض الموقع الكتالوج الكامل المعتمد (${localProducts.length} منتجاً).`,
        messageEn: `Displaying full verified catalog (${localProducts.length} products).`,
      });
    } else if (all.length > 0) {
      onUpdate({
        products: all,
        syncStatus: "sheets-partial",
        messageAr: `تم تحميل ${all.length} منتجاً من Google Sheets.`,
        messageEn: `Loaded ${all.length} products from Google Sheets.`,
      });
    } else {
      throw new Error("No catalog data available");
    }
  } catch {
    if (!localLoaded) {
      onUpdate({
        products: [],
        syncStatus: "error",
        messageAr:
          "تعذر تحميل الكتالوج حالياً. يرجى إعادة تحميل الصفحة أو التواصل عبر واتساب.",
        messageEn:
          "Unable to load catalog right now. Please refresh or contact us via WhatsApp.",
      });
    }
  }
}

export function loadSavedCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Support both new { product, quantity } format and legacy raw Product[] format
    const map = new Map<string, CartItem>();
    for (const entry of parsed) {
      if (entry && typeof entry === "object" && "product" in entry && entry.product) {
        const p = entry.product as Product;
        const key = p.id || `${p.brand}-${p.model}`;
        const qty = Math.max(1, Number(entry.quantity) || 1);
        const existing = map.get(key);
        if (existing) existing.quantity += qty;
        else map.set(key, { product: p, quantity: qty });
      } else if (entry && typeof entry === "object" && ("model" in entry || "brand" in entry)) {
        const p = entry as Product;
        const key = p.id || `${p.brand}-${p.model}`;
        const existing = map.get(key);
        if (existing) existing.quantity += 1;
        else map.set(key, { product: p, quantity: 1 });
      }
    }
    return Array.from(map.values());
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export function loadCurrencyMode(): CurrencyMode {
  try {
    const saved = localStorage.getItem(CURRENCY_MODE_KEY);
    return saved === "syp-old" ? "syp-old" : "syp-new";
  } catch {
    return "syp-new";
  }
}

export function saveCurrencyMode(mode: CurrencyMode): void {
  try {
    localStorage.setItem(CURRENCY_MODE_KEY, mode);
  } catch {
    // ignore
  }
}
