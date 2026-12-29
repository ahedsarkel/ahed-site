export type Language = "ar" | "en";

export type CurrencyMode = "syp-new" | "syp-old";

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "datasheet"
  | "brand";

export interface Product {
  id: string;
  category: string;
  brand: string;
  model: string;
  description: string;
  specs: string;
  price: number;
  img: string;
  productUrl: string;
  datasheet: string;
  note: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ExchangeRateState {
  buy: number;
  sell: number;
  activeRate: number; // Default normalized rate (sell rate from SP-Today)
  updatedAt: string | null;
  sourceUrl: string;
  status: "loading" | "live" | "cached" | "fallback";
  statusMessageAr: string;
  statusMessageEn: string;
}

export type CatalogSyncStatus =
  | "loading"
  | "local-ready"
  | "sheets-live"
  | "sheets-partial"
  | "error";
