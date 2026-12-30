import React, { useMemo, useState } from "react";
import {
  Check,
  Database,
  Eye,
  FileText,
  FilterX,
  Plus,
  Scale,
  Search,
  ShoppingCart,
} from "lucide-react";
import { MACRO_GROUPS } from "../config/siteConfig";
import { formatSypValue } from "../services/dataService";
import { parseQuery, scoreProduct } from "../utils/smartSearch";
import {
  CatalogSyncStatus,
  CurrencyMode,
  Language,
  Product,
  SortOption,
} from "../types";

interface ProductCatalogProps {
  products: Product[];
  syncStatus: CatalogSyncStatus;
  statusMessage: string;
  lang: Language;
  activeRate: number;
  currencyMode: CurrencyMode;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedGroup: string;
  onSelectGroup: (groupId: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  onlyDatasheet: boolean;
  onToggleDatasheet: (val: boolean) => void;
  sortBy: SortOption;
  onChangeSort: (sort: SortOption) => void;
  onResetFilters: () => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  cartQuantities: Record<string, number>;
  compareIds: Set<string>;
  onToggleCompare: (product: Product) => void;
}

const ProductCardItem: React.FC<{
  product: Product;
  lang: Language;
  activeRate: number;
  currencyMode: CurrencyMode;
  inCartQty: number;
  isCompared: boolean;
  onOpen: () => void;
  onAdd: () => void;
  onCompare: () => void;
}> = ({
  product,
  lang,
  activeRate,
  currencyMode,
  inCartQty,
  isCompared,
  onOpen,
  onAdd,
  onCompare,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const isAr = lang === "ar";

  const handleAddClick = () => {
    onAdd();
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <article className="group bg-white border border-[#e3ebf1] rounded-2xl overflow-hidden flex flex-col min-w-0 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(10,37,64,0.09)] hover:border-[#1FAF74]/40 transition duration-200">
      {/* Image Header */}
      <div
        onClick={onOpen}
        className="relative h-40 sm:h-44 bg-[#f8fafc] flex items-center justify-center p-3 overflow-hidden cursor-pointer border-b border-[#eef3f7]"
      >
        {product.img && !imgFailed ? (
          <img
            src={product.img}
            alt={[product.brand, product.model].filter(Boolean).join(" ")}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="text-center px-2">
            <div className="text-xs font-en font-extrabold text-[#0A2540]/60">
              {product.brand || "SenSEyE"}
            </div>
            <div className="text-[11px] text-[#9aabba] mt-0.5 line-clamp-2 font-en">
              {product.model || (isAr ? "صورة المنتج" : "Product Image")}
            </div>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between pointer-events-none">
          {product.datasheet ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0A2540]/85 text-white text-[10px] font-en font-bold shadow-xs">
              <FileText className="w-3 h-3 text-[#6ee7b7]" />
              PDF
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onCompare();
            }}
            title={isAr ? "إضافة للمقارنة" : "Compare product"}
            className={`pointer-events-auto p-1.5 rounded-lg border text-[11px] transition cursor-pointer ${
              isCompared
                ? "bg-[#0A2540] text-[#C9A24B] border-[#0A2540]"
                : "bg-white/90 text-[#647587] border-[#dce7f0] hover:text-[#0A2540]"
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>
        </div>

        {inCartQty > 0 && (
          <span className="absolute bottom-2 end-2 px-2 py-0.5 rounded-full bg-[#1FAF74] text-white text-[10px] font-bold shadow-xs tabular-nums">
            {isAr ? `في السلة: ${inCartQty}` : `In Cart: ${inCartQty}`}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex flex-col gap-1.5 flex-1">
        <div className="flex items-center justify-between gap-1.5 text-[11px]">
          <span className="font-en font-extrabold text-[#1FAF74] truncate">
            {product.brand || "SenSEyE"}
          </span>
          <span className="text-[#778899] truncate text-[10px] bg-[#F2F7FB] px-2 py-0.5 rounded-md">
            {product.category}
          </span>
        </div>

        <h3
          onClick={onOpen}
          className="text-xs sm:text-[13.5px] font-extrabold text-[#0A2540] leading-snug line-clamp-2 min-h-[38px] cursor-pointer hover:text-[#14508C] font-en"
          dir="auto"
        >
          {product.model || product.description || (isAr ? "منتج" : "Product")}
        </h3>

        <p className="text-[11.5px] text-[#647587] line-clamp-2 min-h-[34px] leading-relaxed">
          {product.description || product.specs || ""}
        </p>

        {/* Pricing */}
        <div className="mt-auto pt-2 border-t border-[#f1f5f9]">
          {product.price > 0 ? (
            <div>
              <div className="text-base sm:text-[17px] font-extrabold font-en text-[#1FAF74] tabular-nums leading-tight">
                ${product.price.toLocaleString("en-US")}
              </div>
              <div className="text-[11px] text-[#647587] font-semibold tabular-nums">
                ≈{" "}
                {formatSypValue(
                  product.price,
                  activeRate,
                  currencyMode,
                  lang
                )}
              </div>
            </div>
          ) : (
            <div>
              <div className="text-sm font-extrabold text-[#0A2540]">
                {isAr ? "السعر عند الطلب" : "Price on Request"}
              </div>
              <div className="text-[11px] text-[#647587]">
                {isAr ? "تواصل لتأكيد السعر" : "Contact us for quote"}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="grid grid-cols-2 border-t border-[#e3ebf1] text-xs font-bold">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 bg-[#F2F7FB] hover:bg-[#e4eef6] text-[#0A2540] transition cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 text-[#14508C]" />
          <span>{isAr ? "التفاصيل" : "Details"}</span>
        </button>

        <button
          type="button"
          onClick={handleAddClick}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 transition cursor-pointer ${
            justAdded
              ? "bg-[#1FAF74] text-white"
              : "bg-white hover:bg-[#edfaf3] text-[#1FAF74]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>{isAr ? "تمت الإضافة" : "Added"}</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>{isAr ? "أضف للسلة" : "Add"}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  syncStatus,
  statusMessage,
  lang,
  activeRate,
  currencyMode,
  searchQuery,
  onSearchChange,
  selectedGroup,
  onSelectGroup,
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  onlyDatasheet,
  onToggleDatasheet,
  sortBy,
  onChangeSort,
  onResetFilters,
  onOpenProduct,
  onAddToCart,
  cartQuantities,
  compareIds,
  onToggleCompare,
}) => {
  const [visibleLimit, setVisibleLimit] = useState(36);
  const isAr = lang === "ar";

  // Extract unique sorted categories with counts
  const categoryStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      if (p.category) counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) =>
      a[0].localeCompare(b[0], "ar")
    );
  }, [products]);

  // Extract top brands with counts
  const brandStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      if (p.brand) counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [products]);

  // Tokenized multi-keyword filtering & sorting
  const filteredProducts = useMemo(() => {
        const parsedQuery = parseQuery(searchQuery);
    const scores = new Map<string, number>();
    const activeMacro = MACRO_GROUPS.find((g) => g.id === selectedGroup);
    const allowedCategories =
      activeMacro && activeMacro.categories.length > 0
        ? new Set(activeMacro.categories)
        : null;

    const result = products.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (allowedCategories && !allowedCategories.has(p.category)) return false;
      if (
        selectedBrand &&
        p.brand.toLowerCase() !== selectedBrand.toLowerCase()
      ) {
        return false;
      }
      if (onlyDatasheet && !p.datasheet) return false;

            if (parsedQuery.length > 0) {
        const score = scoreProduct(p, parsedQuery);
        if (score === 0) return false;
        scores.set(p.id, score);
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...result].sort(
        (a, b) => (a.price || 999999) - (b.price || 999999)
      );
    }
    if (sortBy === "price-desc") {
      return [...result].sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    if (sortBy === "datasheet") {
      return [...result].sort(
        (a, b) => Number(Boolean(b.datasheet)) - Number(Boolean(a.datasheet))
      );
    }
    if (sortBy === "brand") {
      return [...result].sort((a, b) => a.brand.localeCompare(b.brand));
    }
    // لما يكون في بحث والترتيب افتراضي: الأكثر صلة أولاً
    if (parsedQuery.length > 0) {
      return [...result].sort(
        (a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0)
      );
    }
    return result;
  }, [
    products,
    searchQuery,
    selectedGroup,
    selectedCategory,
    selectedBrand,
    onlyDatasheet,
    sortBy,
  ]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      selectedGroup !== "all" ||
      selectedCategory ||
      selectedBrand ||
      onlyDatasheet ||
      sortBy !== "default"
  );

  const visibleProducts = filteredProducts.slice(0, visibleLimit);

  return (
    <section id="products" className="py-14 sm:py-16 bg-[#eef4f8] border-y border-[#dde7ef]">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-en font-extrabold tracking-widest text-[#1FAF74] uppercase">
              PRODUCT CATALOG
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              {isAr ? "كتالوج المنتجات والحلول" : "Equipment & Solutions Catalog"}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#647587] max-w-2xl">
              {isAr
                ? "ابحث باسم الماركة أو رقم الموديل أو المواصفات (مثال: Dahua 4MP أو PLANET PoE)، قارن بين الأجهزة، أو أضفها إلى السلة وطلب عرض سعر BOQ."
                : "Search by brand, model, or specs (e.g., Dahua 4MP or PLANET PoE), compare products side-by-side, or build a BOQ quote."}
            </p>
          </div>

          {/* Sync Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#d6e2ec] text-[11px] font-semibold text-[#647587]">
            <Database
              className={`w-3.5 h-3.5 ${
                syncStatus === "sheets-live"
                  ? "text-[#1FAF74]"
                  : "text-[#14508C]"
              }`}
            />
            <span>{statusMessage}</span>
          </div>
        </div>

        {/* Macro Group Quick Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4">
          {MACRO_GROUPS.map((group) => {
            const active = selectedGroup === group.id && !selectedCategory;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => {
                  onSelectGroup(group.id);
                  setVisibleLimit(36);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "bg-[#0A2540] text-white shadow-sm"
                    : "bg-white text-[#0A2540] border border-[#d5e0e8] hover:border-[#1FAF74]"
                }`}
              >
                {isAr ? group.labelAr : group.labelEn}
              </button>
            );
          })}
        </div>

        {/* Search, Category Select, Sort & PDF Toggle */}
        <div className="grid md:grid-cols-12 gap-2.5 mb-4">
          {/* Search Field */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#647587] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setVisibleLimit(36);
              }}
              placeholder={
                isAr
                  ? "ابحث: Dahua، PLANET PoE، MikroTik، NVR، ZKTeco..."
                  : "Search: Dahua, PLANET PoE, MikroTik, NVR, ZKTeco..."
              }
              aria-label={isAr ? "بحث المنتجات" : "Search products"}
              className="w-full bg-white border border-[#d5e0e8] rounded-xl ps-10 pe-4 py-3 text-sm text-[#0A2540] outline-none focus:border-[#1FAF74] focus:ring-3 focus:ring-[#1FAF74]/15"
            />
          </div>

          {/* 26-Sheet Category Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => {
                onSelectCategory(e.target.value);
                setVisibleLimit(36);
              }}
              aria-label={isAr ? "تصفية حسب القسم" : "Filter by category"}
              className="w-full bg-white border border-[#d5e0e8] rounded-xl px-3.5 py-3 text-sm font-semibold text-[#0A2540] outline-none focus:border-[#1FAF74]"
            >
              <option value="">
                {isAr
                  ? `جميع الأقسام (${products.length})`
                  : `All Categories (${products.length})`}
              </option>
              {categoryStats.map(([cat, count]) => (
                <option key={cat} value={cat}>
                  {cat} ({count})
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value as SortOption)}
              aria-label={isAr ? "ترتيب المنتجات" : "Sort products"}
              className="w-full bg-white border border-[#d5e0e8] rounded-xl px-3 py-3 text-xs sm:text-sm font-semibold text-[#0A2540] outline-none focus:border-[#1FAF74]"
            >
              <option value="default">
                {isAr ? "الترتيب الافتراضي" : "Default Order"}
              </option>
              <option value="price-asc">
                {isAr ? "السعر: الأقل أولاً" : "Price: Low to High"}
              </option>
              <option value="price-desc">
                {isAr ? "السعر: الأعلى أولاً" : "Price: High to Low"}
              </option>
              <option value="datasheet">
                {isAr ? "المرفق بنشرة PDF" : "With PDF Datasheet"}
              </option>
              <option value="brand">
                {isAr ? "حسب الماركة A–Z" : "Brand A–Z"}
              </option>
            </select>
          </div>

          {/* PDF Datasheet Filter Button */}
          <div className="md:col-span-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                onToggleDatasheet(!onlyDatasheet);
                setVisibleLimit(36);
              }}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                onlyDatasheet
                  ? "bg-[#0A2540] text-white border-[#0A2540]"
                  : "bg-white text-[#0A2540] border-[#d5e0e8] hover:border-[#1FAF74]"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#1FAF74]" />
              <span>{isAr ? "نشرة PDF فقط" : "PDF Only"}</span>
            </button>
          </div>
        </div>

        {/* Brand Strip */}
        {brandStats.length > 0 && (
          <div
            aria-label={isAr ? "تصفية حسب الماركة" : "Filter by brand"}
            className="flex flex-wrap items-center gap-1.5 mb-5"
          >
            <button
              type="button"
              onClick={() => {
                onSelectBrand("");
                setVisibleLimit(36);
              }}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                !selectedBrand
                  ? "bg-[#1FAF74] text-white border-[#1FAF74]"
                  : "bg-white text-[#0A2540] border-[#d7e2ea] hover:border-[#1FAF74]"
              }`}
            >
              {isAr ? "كل الماركات" : "All Brands"}
            </button>
            {brandStats.slice(0, 18).map(([brand, count]) => {
              const active =
                selectedBrand.toLowerCase() === brand.toLowerCase();
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => {
                    onSelectBrand(active ? "" : brand);
                    setVisibleLimit(36);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-en font-bold border transition cursor-pointer ${
                    active
                      ? "bg-[#0A2540] text-white border-[#0A2540]"
                      : "bg-white text-[#0A2540] border-[#d7e2ea] hover:border-[#1FAF74] hover:text-[#1FAF74]"
                  }`}
                >
                  {brand}{" "}
                  <span className="opacity-70 text-[10px]">({count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Filter Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-[#647587]">
          <div>
            {isAr ? (
              <>
                عرض <strong className="text-[#0A2540]">{visibleProducts.length}</strong>{" "}
                من أصل{" "}
                <strong className="text-[#0A2540]">{filteredProducts.length}</strong>{" "}
                منتج مطابق
              </>
            ) : (
              <>
                Showing{" "}
                <strong className="text-[#0A2540]">{visibleProducts.length}</strong>{" "}
                of{" "}
                <strong className="text-[#0A2540]">{filteredProducts.length}</strong>{" "}
                matching products
              </>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                onResetFilters();
                setVisibleLimit(36);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#d5e0e8] text-[#b34b4b] font-bold hover:bg-red-50 transition cursor-pointer"
            >
              <FilterX className="w-3.5 h-3.5" />
              <span>{isAr ? "مسح الفلاتر" : "Reset Filters"}</span>
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-dashed border-[#c8d6e1] rounded-2xl p-10 text-center">
            <ShoppingCart className="w-10 h-10 text-[#9aabba] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#0A2540]">
              {syncStatus === "loading"
                ? isAr
                  ? "جارٍ تجهيز كتالوج المنتجات..."
                  : "Loading product catalog..."
                : isAr
                ? "لا توجد منتجات تطابق شروط البحث الحالية."
                : "No products match your current filter criteria."}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-3 px-4 py-2 rounded-xl bg-[#1FAF74] text-white text-xs font-bold cursor-pointer"
              >
                {isAr ? "إظهار جميع المنتجات" : "Show All Products"}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {visibleProducts.map((product) => (
              <ProductCardItem
                key={product.id}
                product={product}
                lang={lang}
                activeRate={activeRate}
                currencyMode={currencyMode}
                inCartQty={cartQuantities[product.id] || 0}
                isCompared={compareIds.has(product.id)}
                onOpen={() => onOpenProduct(product)}
                onAdd={() => onAddToCart(product, 1)}
                onCompare={() => onToggleCompare(product)}
              />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {filteredProducts.length > visibleLimit && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + 36)}
              className="px-6 py-3 rounded-xl bg-[#0A2540] hover:bg-[#14508C] text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              {isAr
                ? `عرض المزيد من المنتجات (${
                    filteredProducts.length - visibleLimit
                  } متبقي)`
                : `Load More Products (${
                    filteredProducts.length - visibleLimit
                  } remaining)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
