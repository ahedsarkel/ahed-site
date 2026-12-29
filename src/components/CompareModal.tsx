import React from "react";
import { FileText, Plus, Scale, Trash2, X } from "lucide-react";
import { formatSypValue } from "../services/dataService";
import { CurrencyMode, Language, Product } from "../types";

interface CompareModalProps {
  isOpen: boolean;
  products: Product[];
  lang: Language;
  activeRate: number;
  currencyMode: CurrencyMode;
  onClose: () => void;
  onRemoveProduct: (id: string) => void;
  onClearAll: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  products,
  lang,
  activeRate,
  currencyMode,
  onClose,
  onRemoveProduct,
  onClearAll,
  onAddToCart,
}) => {
  if (!isOpen) return null;
  const isAr = lang === "ar";

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#03111d]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-[#e3ebf1]">
        <div className="sticky top-0 z-10 bg-white px-5 py-4 border-b border-[#e3ebf1] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#1FAF74]" />
            <h3 className="text-base sm:text-lg font-extrabold text-[#0A2540]">
              {isAr
                ? `مقارنة المنتجات (${products.length}/3)`
                : `Compare Products (${products.length}/3)`}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {products.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="text-xs font-bold text-[#b34b4b] hover:underline px-2 py-1 cursor-pointer"
              >
                {isAr ? "مسح الكل" : "Clear All"}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#F2F7FB] text-[#0A2540] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5">
          {products.length === 0 ? (
            <div className="text-center py-10 text-sm text-[#647587]">
              {isAr
                ? "لم تختر أي منتجات للمقارنة بعد."
                : "No products selected for comparison yet."}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-4">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="border border-[#e3ebf1] rounded-2xl p-4 flex flex-col bg-[#fafcfe]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-en font-extrabold text-[#1FAF74]">
                      {p.brand}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveProduct(p.id)}
                      className="text-[#b34b4b] hover:bg-red-50 p-1 rounded-lg cursor-pointer"
                      title={isAr ? "إزالة" : "Remove"}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="h-36 bg-white rounded-xl border border-[#edf2f7] p-2 flex items-center justify-center mb-3">
                    {p.img ? (
                      <img
                        src={p.img}
                        alt={p.model}
                        className="max-h-full object-contain"
                      />
                    ) : (
                      <span className="text-xs text-[#9aabba]">{p.model}</span>
                    )}
                  </div>

                  <h4 className="text-sm font-extrabold font-en text-[#0A2540] mb-1">
                    {p.model}
                  </h4>
                  <div className="text-[11px] text-[#647587] mb-2">
                    {p.category}
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#F2F7FB] mb-3">
                    {p.price > 0 ? (
                      <>
                        <div className="text-base font-extrabold font-en text-[#1FAF74] tabular-nums">
                          ${p.price.toLocaleString("en-US")}
                        </div>
                        <div className="text-[11px] text-[#0A2540] tabular-nums">
                          ≈{" "}
                          {formatSypValue(
                            p.price,
                            activeRate,
                            currencyMode,
                            lang
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="text-xs font-bold text-[#0A2540]">
                        {isAr ? "السعر عند الطلب" : "Price on Request"}
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-[#4b5d6e] leading-relaxed line-clamp-4 mb-3">
                    {p.specs || p.description || "—"}
                  </p>

                  <div className="mt-auto pt-3 border-t border-[#e3ebf1] flex gap-2">
                    <button
                      type="button"
                      onClick={() => onAddToCart(p, 1)}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#1FAF74] text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAr ? "أضف للسلة" : "Add"}</span>
                    </button>
                    {p.datasheet && (
                      <a
                        href={p.datasheet}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white border border-[#d5e0e8] text-[#0A2540] text-xs font-bold"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#1FAF74]" />
                        PDF
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
