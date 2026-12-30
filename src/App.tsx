import { useCallback, useEffect, useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "./config/siteConfig";
import {
  fetchExchangeRate,
  getInitialCachedRate,
  loadCurrencyMode,
  loadProductsWithSync,
  loadSavedCart,
  saveCartToStorage,
  saveCurrencyMode,
} from "./services/dataService";
import {
  CartItem,
  CatalogSyncStatus,
  CurrencyMode,
  ExchangeRateState,
  Language,
  Product,
  SortOption,
} from "./types";
import { Header } from "./components/Header";
import { RateBar } from "./components/RateBar";
import { Hero } from "./components/Hero";
import { SolutionsAndTenders } from "./components/SolutionsAndTenders";
import { ProductCatalog } from "./components/ProductCatalog";
import { SmartrackSection } from "./components/SmartrackSection";
import { ProductModal } from "./components/ProductModal";
import { CompareModal } from "./components/CompareModal";
import { CartDrawer } from "./components/CartDrawer";
import { FounderAndContact } from "./components/FounderAndContact";
import { UpgradePlanModal } from "./components/UpgradePlanModal";

export function App() {
  // Read initial URL params for shareable deep links
  const initialParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  );

  const [lang, setLang] = useState<Language>(
    initialParams.get("lang") === "en" ? "en" : "ar"
  );
  const [currencyMode, setCurrencyMode] = useState<CurrencyMode>(() =>
    loadCurrencyMode()
  );

  // Exchange rate state (SP-Today)
  const [rateState, setRateState] = useState<ExchangeRateState>(() =>
    getInitialCachedRate()
  );
  const [isRefreshingRate, setIsRefreshingRate] = useState(false);

  // Catalog state
  const [products, setProducts] = useState<Product[]>([]);
  const [syncStatus, setSyncStatus] = useState<CatalogSyncStatus>("loading");
  const [catalogMessageAr, setCatalogMessageAr] = useState(
    "جارٍ تحميل المنتجات من الكتالوج..."
  );
  const [catalogMessageEn, setCatalogMessageEn] = useState(
    "Loading products from catalog..."
  );

  // Filters & sorting
  const [searchQuery, setSearchQuery] = useState(
    initialParams.get("q") || ""
  );
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState(
    initialParams.get("cat") || ""
  );
  const [selectedBrand, setSelectedBrand] = useState(
    initialParams.get("brand") || ""
  );
  const [onlyDatasheet, setOnlyDatasheet] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("default");

  // Modals & Drawers
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadSavedCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isUpgradePlanOpen, setIsUpgradePlanOpen] = useState(false);

  // Sync HTML dir & lang attributes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Dynamic document title & Product JSON-LD injection for SEO / shared links
  useEffect(() => {
    const existingScript = document.getElementById("dynamic-product-schema");
    if (existingScript) existingScript.remove();

    if (activeProduct) {
      const titleName = [activeProduct.brand, activeProduct.model]
        .filter(Boolean)
        .join(" ");
      document.title = `${titleName} | SenSEyE Syria`;

      const schema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: titleName || activeProduct.description,
        description: activeProduct.description || activeProduct.specs,
        image: activeProduct.img || undefined,
        brand: activeProduct.brand
          ? { "@type": "Brand", name: activeProduct.brand }
          : undefined,
        category: activeProduct.category,
        offers:
          activeProduct.price > 0
            ? {
                "@type": "Offer",
                priceCurrency: "USD",
                price: activeProduct.price,
                availability: "https://schema.org/InStock",
                seller: {
                  "@type": "Organization",
                  name: "SenSEyE Syria",
                },
              }
            : undefined,
      };

      const script = document.createElement("script");
      script.id = "dynamic-product-schema";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    } else {
      document.title =
        lang === "ar"
          ? "SenSEyE Syria | أنظمة التيار الخفيف، كاميرات المراقبة CCTV، الشبكات والمناقصات"
          : "SenSEyE Syria | CCTV, Security, Networking & Low Current Systems";
    }
  }, [activeProduct, lang]);

  // Load SP-Today exchange rate + 6-hour interval
  const handleRefreshRate = useCallback(async () => {
    setIsRefreshingRate(true);
    setRateState((prev) => ({ ...prev, status: "loading" }));
    const updated = await fetchExchangeRate(rateState);
    setRateState(updated);
    setIsRefreshingRate(false);
  }, [rateState]);

  useEffect(() => {
    let mounted = true;
    fetchExchangeRate(getInitialCachedRate()).then((res) => {
      if (mounted) setRateState(res);
    });

    const interval = window.setInterval(() => {
      fetchExchangeRate(getInitialCachedRate()).then((res) => {
        if (mounted) setRateState(res);
      });
    }, SITE_CONFIG.cacheHours * 3600000);

    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  // Load catalog (local products.json + background Google Sheets sync)
  useEffect(() => {
    let mounted = true;
    const requestedProductId = initialParams.get("product");

    loadProductsWithSync(({ products: loaded, syncStatus: st, messageAr, messageEn }) => {
      if (!mounted) return;
      setProducts(loaded);
      setSyncStatus(st);
      setCatalogMessageAr(messageAr);
      setCatalogMessageEn(messageEn);

      if (requestedProductId && loaded.length > 0) {
        const match = loaded.find(
          (p) =>
            p.id === requestedProductId ||
            p.model.toLowerCase() === requestedProductId.toLowerCase()
        );
        if (match) {
          setActiveProduct((curr) => curr ?? match);
        }
      }
    });

    return () => {
      mounted = false;
    };
  }, [initialParams]);

  // Escape key closes modals/drawers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProduct(null);
        setIsCartOpen(false);
        setIsCompareOpen(false);
        setIsUpgradePlanOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Persist cart & currency mode
  const updateCart = (next: CartItem[]) => {
    setCartItems(next);
    saveCartToStorage(next);
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    const existingIndex = cartItems.findIndex(
      (i) => i.product.id === product.id
    );
    if (existingIndex >= 0) {
      const copy = [...cartItems];
      copy[existingIndex] = {
        ...copy[existingIndex],
        quantity: copy[existingIndex].quantity + qty,
      };
      updateCart(copy);
    } else {
      updateCart([...cartItems, { product, quantity: qty }]);
    }
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    const next = cartItems
      .map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + delta }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(next);
  };

  const handleRemoveCartItem = (productId: string) => {
    updateCart(cartItems.filter((i) => i.product.id !== productId));
  };

  const handleClearCart = () => {
    updateCart([]);
  };

  const handleChangeCurrencyMode = (mode: CurrencyMode) => {
    setCurrencyMode(mode);
    saveCurrencyMode(mode);
  };

  const handleToggleCompare = (product: Product) => {
    setCompareProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      if (prev.length >= 3) {
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  };

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuickJumpGroup = (groupId: string) => {
    setSelectedGroup(groupId);
    setSelectedCategory("");
    setSelectedBrand("");
    scrollToProducts();
  };

  const handleFilterDatasheetsOnly = () => {
    setOnlyDatasheet(true);
    setSelectedGroup("all");
    setSelectedCategory("");
    scrollToProducts();
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedGroup("all");
    setSelectedCategory("");
    setSelectedBrand("");
    setOnlyDatasheet(false);
    setSortBy("default");
  };

  // Computed metrics
  const cartTotalCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );
  const cartTotalUsd = useMemo(
    () =>
      cartItems.reduce(
        (sum, i) => sum + (Number(i.product.price) || 0) * i.quantity,
        0
      ),
    [cartItems]
  );
  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.product.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const compareIds = useMemo(
    () => new Set(compareProducts.map((p) => p.id)),
    [compareProducts]
  );

  const datasheetCount = useMemo(
    () => products.filter((p) => Boolean(p.datasheet)).length,
    [products]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
        cartCount={cartTotalCount}
        cartTotalUsd={cartTotalUsd}
        compareCount={compareProducts.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenUpgradePlan={() => setIsUpgradePlanOpen(true)}
      />

      <RateBar
        rateState={rateState}
        currencyMode={currencyMode}
        onChangeCurrencyMode={handleChangeCurrencyMode}
        onRefreshRate={handleRefreshRate}
        isRefreshing={isRefreshingRate}
        lang={lang}
      />

      <main className="flex-1">
        <Hero
          lang={lang}
          productCount={products.length}
          datasheetCount={datasheetCount}
          onQuickJumpGroup={handleQuickJumpGroup}
        />

        <SolutionsAndTenders
          lang={lang}
          activeRate={rateState.activeRate}
          currencyMode={currencyMode}
          onFilterDatasheetsOnly={handleFilterDatasheetsOnly}
        />

        <ProductCatalog
          products={products}
          syncStatus={syncStatus}
          statusMessage={lang === "ar" ? catalogMessageAr : catalogMessageEn}
          lang={lang}
          activeRate={rateState.activeRate}
          currencyMode={currencyMode}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedGroup={selectedGroup}
          onSelectGroup={(groupId) => {
            setSelectedGroup(groupId);
            setSelectedCategory("");
          }}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            if (cat) setSelectedGroup("all");
          }}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          onlyDatasheet={onlyDatasheet}
          onToggleDatasheet={setOnlyDatasheet}
          sortBy={sortBy}
          onChangeSort={setSortBy}
          onResetFilters={handleResetFilters}
          onOpenProduct={(product) => setActiveProduct(product)}
          onAddToCart={handleAddToCart}
          cartQuantities={cartQuantities}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
        />
		        <SmartrackSection
          products={products}
          lang={lang}
          activeRate={rateState.activeRate}
          currencyMode={currencyMode}
          onOpenProduct={(product) => setActiveProduct(product)}
          onAddToCart={handleAddToCart}
          onShowAllDevices={() => handleQuickJumpGroup("tracking")}
        />

        <FounderAndContact
          lang={lang}
          onJumpToGroup={handleQuickJumpGroup}
          onOpenUpgradePlan={() => setIsUpgradePlanOpen(true)}
        />
      </main>

      {/* Floating WhatsApp Quick Button */}
      <a
        href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp SenSEyE Syria"
        className="fixed bottom-5 start-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold text-xs shadow-xl shadow-[#0A2540]/25 hover:scale-105 transition print:hidden"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">
          {lang === "ar" ? "استشارة واتساب" : "WhatsApp Us"}
        </span>
      </a>

      {/* Modals & Drawers */}
      <ProductModal
        product={activeProduct}
        lang={lang}
        activeRate={rateState.activeRate}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CompareModal
        isOpen={isCompareOpen}
        products={compareProducts}
        lang={lang}
        activeRate={rateState.activeRate}
        currencyMode={currencyMode}
        onClose={() => setIsCompareOpen(false)}
        onRemoveProduct={(id) =>
          setCompareProducts((prev) => prev.filter((p) => p.id !== id))
        }
        onClearAll={() => setCompareProducts([])}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        lang={lang}
        activeRate={rateState.activeRate}
        currencyMode={currencyMode}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <UpgradePlanModal
        isOpen={isUpgradePlanOpen}
        lang={lang}
        onClose={() => setIsUpgradePlanOpen(false)}
      />
    </div>
  );
}

export default App;
