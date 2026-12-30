import { useMemo } from "react";
import {
  Bell,
  Check,
  FileText,
  Fuel,
  Gauge,
  History,
  LayoutDashboard,
  type LucideIcon,
  MapPin,
  MessageCircle,
  Route,
  ShoppingCart,
  Smartphone,
  Thermometer,
  UserCheck,
  Wallet,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { SMARTRACK_CONTENT } from "../config/smartrackContent";
import { formatSypValue } from "../services/dataService";
import { CurrencyMode, Language, Product } from "../types";

// أيقونات المزايا الـ12 بالترتيب نفسه في smartrackContent.ts
const FEATURE_ICONS: LucideIcon[] = [
  MapPin,
  Bell,
  Gauge,
  Wallet,
  History,
  Fuel,
  UserCheck,
  FileText,
  Route,
  Thermometer,
  Wrench,
  LayoutDashboard,
];

function waLink(text: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

interface SmartrackSectionProps {
  products: Product[];
  lang: Language;
  activeRate: number;
  currencyMode: CurrencyMode;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onShowAllDevices: () => void;
}

export function SmartrackSection({
  products,
  lang,
  activeRate,
  currencyMode,
  onOpenProduct,
  onAddToCart,
  onShowAllDevices,
}: SmartrackSectionProps) {
  const C = SMARTRACK_CONTENT;
  const isAr = lang === "ar";
  const pick = (ar: string, en: string) => (isAr ? ar : en);

  const devices = useMemo(
    () => products.filter((p) => p.category === "smartrack"),
    [products]
  );

  return (
    <section id="smartrack" className="py-20 bg-slate-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-5">
        {/* الترويسة */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-[#1FAF74] font-bold text-sm tracking-widest uppercase mb-3">
            SmarTrack
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-[#0A2540] mb-4">
            {pick(C.heroTitleAr, C.heroTitleEn)}
          </h2>
          <p className="text-slate-600 leading-relaxed">
            {pick(C.heroDescAr, C.heroDescEn)}
          </p>
          <p className="mt-5 inline-block text-xs text-slate-500 bg-white border border-slate-200 rounded-full px-4 py-1.5">
            {pick(C.disclaimerAr, C.disclaimerEn)}
          </p>
        </div>

        {/* المزايا */}
        <h3 className="text-2xl font-black text-[#0A2540] mb-8 text-center">
          {pick(C.featuresTitleAr, C.featuresTitleEn)}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {C.features.map((f, i) => {
            const Icon = FEATURE_ICONS[i];
            return (
              <div
                key={f.en}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EEF9F4] text-[#1FAF74] flex items-center justify-center mb-4">
                  {Icon && <Icon className="w-6 h-6" />}
                </div>
                <h4 className="font-bold text-[#0A2540] mb-2">
                  {pick(f.ar, f.en)}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pick(f.descAr, f.descEn)}
                </p>
              </div>
            );
          })}
        </div>

        {/* الباقات */}
        <h3 className="text-2xl font-black text-[#0A2540] mb-2 text-center">
          {pick(C.packagesTitleAr, C.packagesTitleEn)}
        </h3>
        <p className="text-center text-sm text-[#1FAF74] font-bold mb-8">
          {pick(C.packagesNoteAr, C.packagesNoteEn)}
        </p>
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {C.packages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col"
            >
              <h4 className="text-2xl font-black text-[#0A2540] mb-1">
                {pick(pkg.nameAr, pkg.nameEn)}
              </h4>
              <p className="text-sm text-slate-500 mb-5">
                {pick(pkg.audienceAr, pkg.audienceEn)}
              </p>
              <ul className="space-y-2.5 mb-7 flex-1">
                {pkg.features.map((f) => (
                  <li key={f.en} className="flex gap-2 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#1FAF74] shrink-0 mt-0.5" />
                    <span>{pick(f.ar, f.en)}</span>
                  </li>
                ))}
              </ul>
              <a
                href={waLink(
                  pick(
                    `أرغب بالاستفسار عن باقة ${pkg.nameAr} من خدمة SmarTrack`,
                    `I would like to ask about the ${pkg.nameEn} package of SmarTrack`
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0A2540] hover:bg-[#0F3461] text-white font-bold py-3 rounded-full transition"
              >
                <MessageCircle className="w-4 h-4" />
                {pick("استفسر عن السعر", "Ask for price")}
              </a>
            </div>
          ))}
        </div>

        {/* الأجهزة */}
        <h3 className="text-2xl font-black text-[#0A2540] mb-2 text-center">
          {pick(C.devicesTitleAr, C.devicesTitleEn)}
        </h3>
        <p className="text-center text-slate-600 mb-10">
          {pick(C.devicesDescAr, C.devicesDescEn)}
        </p>

        {devices.length === 0 ? (
          <p className="text-center text-slate-500 py-10">
            {pick(
              "جارٍ تحميل أجهزة التتبع من الكتالوج...",
              "Loading tracking devices from the catalog..."
            )}
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {devices.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onOpenProduct(p)}
                  className="w-full h-56 flex items-center justify-center p-4 bg-white border-b border-slate-100"
                >
                  {p.img ? (
                    <img
                      src={p.img}
                      alt={p.model}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-slate-300 text-sm">—</span>
                  )}
                </button>

                <div className="p-5 flex flex-col flex-1">
                  <p className="text-xs text-[#1FAF74] font-bold mb-1">
                    {p.brand}
                  </p>
                  <h4 className="font-bold text-[#0A2540] mb-2">{p.model}</h4>
                  <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                    {p.description}
                  </p>

                  <div className="mt-auto">
                    <div className="mb-4">
                      <div className="text-2xl font-black text-[#0A2540]">
                        {p.price > 0
                          ? `$${p.price}`
                          : pick("حسب الطلب", "On request")}
                      </div>
                      {p.price > 0 && (
                        <div className="text-xs text-slate-500">
                          {formatSypValue(
                            p.price,
                            activeRate,
                            currencyMode,
                            lang
                          )}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(p)}
                        className="py-2.5 rounded-full border border-slate-300 text-[#0A2540] text-sm font-bold hover:bg-slate-50 transition"
                      >
                        {pick("التفاصيل", "Details")}
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(p, 1)}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#1FAF74] hover:bg-[#15945F] text-white text-sm font-bold transition"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        {pick("للسلة", "Add")}
                      </button>
                    </div>

                    {p.datasheet && (
                      <a
                        href={p.datasheet}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#0A2540] hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        {pick("النشرة الفنية PDF", "Datasheet PDF")}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {devices.length > 0 && (
          <div className="text-center mt-8">
            <button
              type="button"
              onClick={onShowAllDevices}
              className="text-sm font-bold text-[#0A2540] underline underline-offset-4 hover:text-[#1FAF74]"
            >
              {pick(
                "عرض كل أجهزة التتبع في الكتالوج",
                "Show all tracking devices in the catalog"
              )}
            </button>
          </div>
        )}

        {/* التطبيق */}
        <div className="bg-[#0A2540] text-white rounded-3xl p-8 md:p-12 mt-20 mb-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Smartphone className="w-10 h-10 text-[#1FAF74] mb-4" />
            <h3 className="text-2xl font-black mb-3">
              {pick(C.mobileTitleAr, C.mobileTitleEn)}
            </h3>
            <p className="text-slate-300 leading-relaxed">
              {pick(C.mobileDescAr, C.mobileDescEn)}
            </p>
          </div>
          <div className="md:text-end">
            <p className="text-[#1FAF74] font-bold text-lg">
              {pick(C.mobileStoresAr, C.mobileStoresEn)}
            </p>
          </div>
        </div>

        {/* الدعوة للتواصل */}
        <div className="text-center bg-white rounded-3xl border border-slate-200 p-10">
          <h3 className="text-2xl font-black text-[#0A2540] mb-3">
            {pick(C.ctaTitleAr, C.ctaTitleEn)}
          </h3>
          <p className="text-slate-600 mb-7">
            {pick(C.ctaDescAr, C.ctaDescEn)}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <a
              href={waLink(
                pick(C.whatsappTextAr, C.whatsappTextEn)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold px-6 py-3 rounded-full transition"
            >
              <MessageCircle className="w-4 h-4" />
              {pick(C.ctaButtonAr, C.ctaButtonEn)}
            </a>
            <a
              href="tel:+963116119310"
              className="inline-flex items-center gap-2 border border-slate-300 text-[#0A2540] font-bold px-6 py-3 rounded-full hover:bg-slate-50 transition"
            >
              {C.phoneDisplay}
            </a>
            <a
              href={`mailto:${C.email}`}
              className="inline-flex items-center gap-2 border border-slate-300 text-[#0A2540] font-bold px-6 py-3 rounded-full hover:bg-slate-50 transition"
            >
              {C.email}
            </a>
          </div>
          <a
            href={waLink(pick(C.loginAr, C.loginEn))}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#0A2540] underline underline-offset-4 hover:text-[#1FAF74]"
          >
            {pick(C.loginAr, C.loginEn)} · {pick(C.loginNoteAr, C.loginNoteEn)}
          </a>
        </div>
      </div>
    </section>
  );
}

export default SmartrackSection;