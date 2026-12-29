import React, { useState } from "react";
import {
  Check,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  ShoppingCart,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { formatSypValue } from "../services/dataService";
import { Language, Product } from "../types";

interface ProductModalProps {
  product: Product | null;
  lang: Language;
  activeRate: number;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  lang,
  activeRate,
  onClose,
  onAddToCart,
}) => {
  const [qty, setQty] = useState(1);
  const [copiedLink, setCopiedLink] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!product) return null;

  const isAr = lang === "ar";
  const specBullets = product.specs
    ? product.specs
        .split(/;\s*|\n+/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const handleShareLink = async () => {
    const shareUrl = `${window.location.origin}${
      window.location.pathname
    }?product=${encodeURIComponent(product.id)}#products`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback prompt if clipboard unavailable
      window.prompt(
        isAr ? "انسخ رابط المنتج المباشر:" : "Copy direct product URL:",
        shareUrl
      );
    }
  };

  const whatsappMessage = encodeURIComponent(
    `${isAr ? "مرحباً SenSEyE، استفسار عن المنتج:" : "Hello SenSEyE, inquiry about:"}\n` +
      `${[product.brand, product.model].filter(Boolean).join(" ")}\n` +
      `${product.category ? `(${product.category})` : ""}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#03111d]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl border border-[#e3ebf1]">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 py-3.5 border-b border-[#e3ebf1] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2.5 py-1 rounded-lg bg-[#0A2540] text-white text-xs font-en font-bold">
              {product.brand || "SenSEyE"}
            </span>
            <span className="text-xs text-[#647587] font-semibold truncate">
              {product.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F2F7FB] hover:bg-[#e3edf6] text-[#0A2540] text-xs font-bold transition cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1FAF74]" />
                  <span>{isAr ? "تم نسخ الرابط" : "Link Copied"}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#14508C]" />
                  <span>{isAr ? "مشاركة" : "Share"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="p-2 rounded-xl bg-[#F2F7FB] hover:bg-[#e3edf6] text-[#0A2540] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <div className="grid sm:grid-cols-12 gap-5 items-start">
            {/* Image Showcase */}
            <div className="sm:col-span-5 bg-[#f8fafc] border border-[#e8eef3] rounded-2xl p-4 flex items-center justify-center min-h-[210px]">
              {product.img && !imgError ? (
                <img
                  src={product.img}
                  alt={[product.brand, product.model].filter(Boolean).join(" ")}
                  onError={() => setImgError(true)}
                  className="max-h-56 w-full object-contain"
                />
              ) : (
                <img
                  src="assets/Senseye_logo_horizontal_color.png"
                  alt="SenSEyE"
                  className="max-h-24 object-contain opacity-70"
                />
              )}
            </div>

            {/* Primary Info & Price */}
            <div className="sm:col-span-7">
              <h3
                id="modal-product-title"
                className="text-lg sm:text-xl font-extrabold text-[#0A2540] font-en leading-snug"
                dir="auto"
              >
                {[product.brand, product.model].filter(Boolean).join(" ") ||
                  product.description}
              </h3>

              {/* Price Box */}
              <div className="mt-3 p-3.5 rounded-2xl bg-[#F2F7FB] border border-[#dce7f0]">
                {product.price > 0 ? (
                  <>
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-2xl font-extrabold font-en text-[#1FAF74] tabular-nums">
                        ${product.price.toLocaleString("en-US")}
                      </span>
                      <span className="text-xs font-bold text-[#0A2540] tabular-nums">
                        ≈{" "}
                        {formatSypValue(
                          product.price,
                          activeRate,
                          "syp-new",
                          lang
                        )}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-[#647587] tabular-nums">
                      {isAr ? "يعادل بالليرة القديمة:" : "Old SYP equivalent:"}{" "}
                      <strong>
                        {formatSypValue(
                          product.price,
                          activeRate,
                          "syp-old",
                          lang
                        )}
                      </strong>{" "}
                      · {isAr ? "كفالة سنة" : "1-Year Warranty"}
                    </div>
                  </>
                ) : (
                  <div className="text-base font-extrabold text-[#0A2540]">
                    {isAr
                      ? "السعر عند الطلب — يرجى التواصل عبر واتساب"
                      : "Price on Request — Contact us via WhatsApp"}
                  </div>
                )}
              </div>

              {product.description && (
                <p className="mt-3 text-xs sm:text-sm text-[#394b5c] leading-relaxed">
                  {product.description}
                </p>
              )}

              {product.note && (
                <p className="mt-2 text-[11px] text-[#647587]">{product.note}</p>
              )}
            </div>
          </div>

          {/* Technical Specs Block */}
          {specBullets.length > 0 && (
            <div className="mt-5">
              <div className="text-xs font-bold text-[#0A2540] mb-2">
                {isAr
                  ? "المواصفات الفنية (Technical Specifications):"
                  : "Technical Specifications:"}
              </div>
              <ul
                dir="ltr"
                className="bg-[#f4f8fb] border border-[#e1ebf2] rounded-2xl p-3.5 space-y-1.5 text-left text-xs font-en text-[#1e3347]"
              >
                {specBullets.map((spec, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#1FAF74] font-bold">•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Controls */}
          <div className="mt-6 pt-4 border-t border-[#e3ebf1] flex flex-wrap items-center gap-2.5">
            {/* Quantity Selector */}
            <div className="inline-flex items-center border border-[#d5e0e8] rounded-xl bg-[#F8FAFC]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2.5 text-[#0A2540] hover:text-[#1FAF74] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 font-en font-extrabold text-sm text-[#0A2540] tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="p-2.5 text-[#0A2540] hover:text-[#1FAF74] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, qty);
                onClose();
              }}
              className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold text-sm transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>
                {isAr ? `أضف إلى السلة (${qty})` : `Add to Cart (${qty})`}
              </span>
            </button>

            {/* WhatsApp Inquiry */}
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0A2540] hover:bg-[#14508C] text-white font-bold text-xs sm:text-sm transition"
            >
              <MessageCircle className="w-4 h-4 text-[#6ee7b7]" />
              <span>{isAr ? "اسأل عبر واتساب" : "Ask on WhatsApp"}</span>
            </a>

            {/* Official PDF Datasheet */}
            {product.datasheet && (
              <a
                href={product.datasheet}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#F2F7FB] hover:bg-[#e3edf6] text-[#0A2540] border border-[#d5e0e8] font-bold text-xs sm:text-sm transition"
              >
                <FileText className="w-4 h-4 text-[#1FAF74]" />
                <span>{isAr ? "النشرة الفنية PDF" : "Datasheet PDF"}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
