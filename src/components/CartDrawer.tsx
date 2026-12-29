import React, { useState } from "react";
import {
  MessageCircle,
  Minus,
  Plus,
  Printer,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { SITE_CONFIG, SYRIAN_CITIES } from "../config/siteConfig";
import { formatSypValue } from "../services/dataService";
import { CartItem, CurrencyMode, Language } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  lang: Language;
  activeRate: number;
  currencyMode: CurrencyMode;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  lang,
  activeRate,
  currencyMode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [serviceType, setServiceType] = useState<"supply" | "turnkey">(
    "supply"
  );
  const [clientName, setClientName] = useState("");
  const [city, setCity] = useState(SYRIAN_CITIES[0]);

  const isAr = lang === "ar";

  const totalUsd = items.reduce(
    (sum, item) => sum + (Number(item.product.price) || 0) * item.quantity,
    0
  );
  const hasOnRequestItems = items.some((i) => !i.product.price);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    const header = isAr
      ? "طلب / عرض سعر من متجر SenSEyE Syria:"
      : "Order / Quote Request from SenSEyE Syria:";
    const metaLines = [
      clientName.trim()
        ? `• ${isAr ? "الجهة / الاسم" : "Client"}: ${clientName.trim()}`
        : "",
      `• ${isAr ? "المحافظة" : "Location"}: ${city}`,
      `• ${isAr ? "نوع الخدمة" : "Service"}: ${
        serviceType === "turnkey"
          ? isAr
            ? "توريد مع تركيب وبرمجة"
            : "Supply + Installation & Programming"
          : isAr
          ? "توريد معدات فقط"
          : "Equipment Supply Only"
      }`,
      "---",
    ].filter(Boolean);

    const itemLines = items.map((item, idx) => {
      const title = [item.product.brand, item.product.model]
        .filter(Boolean)
        .join(" ");
      const unitPrice = item.product.price
        ? `$${item.product.price}`
        : isAr
        ? "عند الطلب"
        : "On request";
      const lineTotal = item.product.price
        ? ` = $${(item.product.price * item.quantity).toLocaleString("en-US")}`
        : "";
      return `${idx + 1}. ${title} × ${item.quantity} (${unitPrice}${lineTotal})`;
    });

    const footerLines = [
      "---",
      `${isAr ? "المجموع التقريبي" : "Estimated Total"}: $${totalUsd.toLocaleString(
        "en-US"
      )} ≈ ${formatSypValue(totalUsd, activeRate, currencyMode, lang)}${
        hasOnRequestItems
          ? isAr
            ? " (+ أصناف يحدد سعرها)"
            : " (+ on-request items)"
          : ""
      }`,
    ];

    const fullText = [header, ...metaLines, ...itemLines, ...footerLines].join(
      "\n"
    );
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
        fullText
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handlePrintBoq = () => {
    if (items.length === 0) return;
    window.print();
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#03111d]/60 backdrop-blur-xs"
        >
          <aside
            aria-label={isAr ? "سلة المشتريات" : "Shopping Cart"}
            onClick={(e) => e.stopPropagation()}
            className="fixed top-0 bottom-0 end-0 w-[min(430px,95vw)] bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#e3ebf1] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#1FAF74]" />
                <h3 className="text-base font-extrabold text-[#0A2540]">
                  {isAr
                    ? `السلة وجدول الكميات (${totalCount})`
                    : `Cart & BOQ (${totalCount})`}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-bold text-[#b34b4b] hover:underline px-2 py-1 cursor-pointer"
                  >
                    {isAr ? "إفراغ" : "Clear"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-xl bg-[#F2F7FB] text-[#0A2540] hover:bg-[#e3edf6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-14">
                  <ShoppingCart className="w-12 h-12 text-[#c2d1de] mx-auto mb-3" />
                  <p className="text-sm font-bold text-[#0A2540]">
                    {isAr ? "السلة فارغة حالياً" : "Your cart is currently empty"}
                  </p>
                  <p className="text-xs text-[#647587] mt-1">
                    {isAr
                      ? "أضف المنتجات من الكتالوج لإرسال طلبك أو طباعة عرض سعر BOQ."
                      : "Add items from the catalog to order via WhatsApp or print a BOQ quote."}
                  </p>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <div className="divide-y divide-[#e8eff5] border border-[#e3ebf1] rounded-2xl px-3.5 bg-[#fafcfe]">
                    {items.map(({ product, quantity }) => (
                      <div key={product.id} className="py-3 flex gap-3 items-center">
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] font-en font-bold text-[#1FAF74]">
                            {product.brand}
                          </div>
                          <div
                            className="text-xs font-extrabold font-en text-[#0A2540] truncate"
                            dir="auto"
                          >
                            {product.model || product.description}
                          </div>
                          <div className="text-[11px] text-[#647587] tabular-nums mt-0.5">
                            {product.price > 0
                              ? `$${product.price.toLocaleString(
                                  "en-US"
                                )} × ${quantity} = $${(
                                  product.price * quantity
                                ).toLocaleString("en-US")}`
                              : isAr
                              ? "السعر عند الطلب"
                              : "Price on Request"}
                          </div>
                        </div>

                        {/* Qty Controls */}
                        <div className="inline-flex items-center border border-[#d5e0e8] rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="p-1.5 text-[#0A2540] hover:text-[#1FAF74] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-en font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="p-1.5 text-[#0A2540] hover:text-[#1FAF74] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label="Remove item"
                          className="p-1.5 text-[#b34b4b] hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Project / Client Meta Options */}
                  <div className="bg-[#F2F7FB] border border-[#dce7f0] rounded-2xl p-3.5 space-y-2.5">
                    <div className="text-xs font-bold text-[#0A2540]">
                      {isAr
                        ? "خيارات الطلب / جدول الكميات (اختياري):"
                        : "Order / BOQ Details (Optional):"}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setServiceType("supply")}
                        className={`py-2 px-2 rounded-xl border transition cursor-pointer ${
                          serviceType === "supply"
                            ? "bg-[#0A2540] text-white border-[#0A2540]"
                            : "bg-white text-[#0A2540] border-[#d5e0e8]"
                        }`}
                      >
                        {isAr ? "توريد فقط" : "Supply Only"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setServiceType("turnkey")}
                        className={`py-2 px-2 rounded-xl border transition cursor-pointer ${
                          serviceType === "turnkey"
                            ? "bg-[#0A2540] text-white border-[#0A2540]"
                            : "bg-white text-[#0A2540] border-[#d5e0e8]"
                        }`}
                      >
                        {isAr ? "توريد + تركيب وبرمجة" : "Supply + Install"}
                      </button>
                    </div>

                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={
                        isAr
                          ? "اسم الشركة / الجهة / العميل (لعرض السعر)"
                          : "Company / Client Name (for quotation)"
                      }
                      className="w-full bg-white border border-[#d5e0e8] rounded-xl px-3 py-2 text-xs text-[#0A2540] outline-none focus:border-[#1FAF74]"
                    />

                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-white border border-[#d5e0e8] rounded-xl px-3 py-2 text-xs font-semibold text-[#0A2540] outline-none focus:border-[#1FAF74]"
                    >
                      {SYRIAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & Actions */}
            {items.length > 0 && (
              <div className="p-5 border-t border-[#e3ebf1] bg-white space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-[#647587]">
                    {isAr ? "المجموع التقريبي:" : "Estimated Total:"}
                  </span>
                  <div className="text-end">
                    <div className="text-xl font-extrabold font-en text-[#0A2540] tabular-nums">
                      ${totalUsd.toLocaleString("en-US")}
                    </div>
                    <div className="text-xs font-bold text-[#1FAF74] tabular-nums">
                      ≈{" "}
                      {formatSypValue(
                        totalUsd,
                        activeRate,
                        currencyMode,
                        lang
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold text-sm transition cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {isAr
                      ? "إرسال الطلب عبر واتساب"
                      : "Send Order via WhatsApp"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintBoq}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F2F7FB] hover:bg-[#e3edf6] text-[#0A2540] border border-[#d5e0e8] font-bold text-xs transition cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#14508C]" />
                  <span>
                    {isAr
                      ? "طباعة / حفظ عرض سعر مبدئي (PDF / BOQ)"
                      : "Print / Save Proforma BOQ Quote (PDF)"}
                  </span>
                </button>

                <p className="text-[11px] text-[#647587] text-center">
                  {isAr
                    ? "تأكيد التوفر والسعر النهائي يتم مع فريق SenSEyE قبل اعتماد الطلب."
                    : "Final stock availability and pricing confirmed with SenSEyE before approval."}
                </p>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Hidden Printable Official BOQ Sheet (visible on window.print) */}
      <div id="printable-boq" className="hidden" dir={isAr ? "rtl" : "ltr"}>
        <div className="flex items-center justify-between border-b-2 border-[#0A2540] pb-4 mb-5">
          <div>
            <img
              src="assets/Senseye_logo_horizontal_color.png"
              alt="SenSEyE Syria"
              className="h-12 object-contain"
            />
            <p className="text-xs text-[#647587] mt-1">
              SenSEyE Syria — Low Current Systems, Security & Networking
            </p>
          </div>
          <div className="text-xs space-y-1 text-end">
            <div className="font-bold text-sm text-[#0A2540]">
              {isAr
                ? "عرض سعر مبدئي / جدول كميات (BOQ)"
                : "Proforma Quotation / BOQ"}
            </div>
            <div>
              {isAr ? "التاريخ:" : "Date:"}{" "}
              {new Date().toLocaleDateString("en-GB")}
            </div>
            <div>WhatsApp: +963 932 234 016</div>
            {clientName && (
              <div>
                {isAr ? "السادة:" : "Client:"} <strong>{clientName}</strong> (
                {city})
              </div>
            )}
          </div>
        </div>

        <table className="w-full border-collapse text-xs mb-5">
          <thead>
            <tr className="bg-[#F2F7FB] text-[#0A2540] border-y border-[#cbd5e1]">
              <th className="p-2 text-start">#</th>
              <th className="p-2 text-start">
                {isAr ? "الماركة والموديل" : "Brand & Model"}
              </th>
              <th className="p-2 text-start">{isAr ? "القسم" : "Category"}</th>
              <th className="p-2 text-center">{isAr ? "الكمية" : "Qty"}</th>
              <th className="p-2 text-end">{isAr ? "الإفرادي ($)" : "Unit ($)"}</th>
              <th className="p-2 text-end">{isAr ? "الإجمالي ($)" : "Total ($)"}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item.product.id} className="border-b border-[#e2e8f0]">
                <td className="p-2">{index + 1}</td>
                <td className="p-2 font-bold">
                  {[item.product.brand, item.product.model]
                    .filter(Boolean)
                    .join(" ")}
                </td>
                <td className="p-2">{item.product.category}</td>
                <td className="p-2 text-center">{item.quantity}</td>
                <td className="p-2 text-end">
                  {item.product.price > 0 ? `$${item.product.price}` : "—"}
                </td>
                <td className="p-2 text-end font-bold">
                  {item.product.price > 0
                    ? `$${(item.product.price * item.quantity).toLocaleString(
                        "en-US"
                      )}`
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-start border-t-2 border-[#0A2540] pt-3 text-xs">
          <div className="space-y-1 text-[#647587] max-w-md">
            <div>
              •{" "}
              {isAr
                ? `نوع العرض: ${
                    serviceType === "turnkey"
                      ? "توريد مع دراسة تركيب وبرمجة"
                      : "توريد معدات فقط"
                  }`
                : `Scope: ${
                    serviceType === "turnkey"
                      ? "Supply + Installation Inquiry"
                      : "Equipment Supply"
                  }`}
            </div>
            <div>
              •{" "}
              {isAr
                ? "الأسعار استرشادية وفق نشرة SP-Today وتثبت رسمياً عند تأكيد الطلب مع فريق SenSEyE."
                : "Indicative pricing referenced to SP-Today; confirmed upon formal order."}
            </div>
            <div>
              •{" "}
              {isAr
                ? "الكفالة المعلنة على التجهيزات: سنة كاملة وفق شروط الشركة."
                : "Declared hardware warranty: 1 full year."}
            </div>
          </div>

          <div className="text-end space-y-1">
            <div className="text-base font-extrabold text-[#0A2540]">
              Total: ${totalUsd.toLocaleString("en-US")}
            </div>
            <div>
              ≈ {formatSypValue(totalUsd, activeRate, "syp-new", lang)} (SP-Today:{" "}
              {activeRate})
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
