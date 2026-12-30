import React, { useState } from "react";
import {
  Globe,
  Menu,
  MessageCircle,
  Scale,
  ShoppingCart,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { Language } from "../types";

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  cartTotalUsd: number;
  compareCount: number;
  onOpenCart: () => void;
  onOpenCompare: () => void;
  onOpenUpgradePlan: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  cartCount,
  cartTotalUsd,
  compareCount,
  onOpenCart,
  onOpenCompare,
  onOpenUpgradePlan,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAr = lang === "ar";

  const navItems = [
    { href: "#top", label: isAr ? "الرئيسية" : "Home" },
    { href: "#solutions", label: isAr ? "الحلول" : "Solutions" },
    { href: "#estimator", label: isAr ? "مصمم المشاريع" : "System Estimator" },
    { href: "#ten", label: isAr ? "المناقصات" : "Tenders" },
    { href: "#products", label: isAr ? "المنتجات" : "Catalog" },
    { href: "#smartrack", label: "SmarTrack" },
    { href: "#founder", label: isAr ? "عن SenSEyE" : "About" },
    { href: "#contact", label: isAr ? "تواصل" : "Contact" },
  ];

  return (
    <>
      {/* Top utility bar */}
      <div id="top" className="bg-[#061A2B] text-[#dce8f1] text-xs border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#1FAF74] animate-pulse" />
            <span>
              {isAr
                ? "SenSEyE سوريا | أنظمة التيار الخفيف، الشبكات، الحماية والمناقصات"
                : "SenSEyE Syria | Low Current Systems, Security, Networking & Tenders"}
            </span>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={onOpenUpgradePlan}
              className="inline-flex items-center gap-1.5 text-[#f0d48a] hover:text-white transition font-semibold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isAr ? "خطة التحديث المجانية" : "Free Upgrade Plan"}
              </span>
            </button>
            <span className="text-white/25 hidden sm:inline">|</span>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#9ef0c8] hover:text-white font-bold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>
                {isAr ? "اطلب استشارة عبر واتساب" : "WhatsApp Consultation"}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e3ebf1] shadow-[0_4px_24px_rgba(10,37,64,0.04)]">
        <div className="max-w-[1200px] mx-auto px-4 min-h-[78px] flex items-center justify-between gap-2 sm:gap-3">
          <a
            href="#top"
            aria-label={isAr ? "SenSEyE الرئيسية" : "SenSEyE Home"}
            className="flex items-center shrink-0"
          >
            <img
              src="assets/Senseye_logo_horizontal_color.png"
              alt="SenSEyE — We put Internet over Anything!"
              className="w-[104px] min-[360px]:w-[132px] sm:w-[195px] max-h-[56px] object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={isAr ? "القائمة الرئيسية" : "Main navigation"}
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-xl text-[13px] font-bold text-[#0A2540] hover:bg-[#F2F7FB] hover:text-[#14508C] transition whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={onToggleLang}
              title={isAr ? "Switch to English" : "التبديل إلى العربية"}
              className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-xl bg-[#F2F7FB] hover:bg-[#e3edf6] text-[#0A2540] text-xs font-bold transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#14508C] hidden sm:block" />
              <span className="font-en">{isAr ? "EN" : "عربي"}</span>
            </button>

            {/* Compare Button */}
            {compareCount > 0 && (
              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex items-center gap-1.5 px-1.5 sm:px-3 py-2 rounded-xl bg-[#0A2540] hover:bg-[#14508C] text-white text-xs font-bold transition cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-[#C9A24B]" />
                <span className="hidden sm:inline">
                  {isAr ? "مقارنة" : "Compare"}
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-white/15 text-[11px] tabular-nums">
                  {compareCount}
                </span>
              </button>
            )}

            {/* Cart / BOQ Button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={isAr ? `السلة / BOQ (${cartCount})` : `Cart / BOQ (${cartCount})`}
              className="inline-flex items-center gap-2 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-[#1FAF74] hover:bg-[#15945F] text-white text-xs sm:text-[13px] font-bold shadow-sm transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{isAr ? "السلة / BOQ" : "Cart / BOQ"}</span>
              <span className="px-1.5 py-0.5 rounded-md bg-black/20 text-[11px] font-en tabular-nums">
                {cartCount}
              </span>
              {cartTotalUsd > 0 && (
                <span className="hidden md:inline text-[11px] font-en tabular-nums text-white/90 border-s border-white/25 ps-2">
                  ${cartTotalUsd.toLocaleString("en-US")}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={isAr ? "فتح القائمة" : "Toggle menu"}
              className="lg:hidden p-2 sm:p-2.5 rounded-xl bg-[#F2F7FB] text-[#0A2540] hover:bg-[#e3edf6] transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#e3ebf1] px-4 py-3 shadow-lg">
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-bold text-[#0A2540] hover:bg-[#F2F7FB] transition"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
};
