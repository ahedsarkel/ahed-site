import React from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Camera,
  Cpu,
  FileCheck2,
  Flame,
  KeyRound,
  Network,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { Language } from "../types";

interface HeroProps {
  lang: Language;
  productCount: number;
  datasheetCount: number;
  onQuickJumpGroup: (groupId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  productCount,
  datasheetCount,
  onQuickJumpGroup,
}) => {
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const quickPillars = [
    {
      id: "cctv",
      icon: Camera,
      titleAr: "كاميرات المراقبة CCTV",
      titleEn: "IP & HD Surveillance",
      subAr: "Dahua · NVR · AI WizMind",
      subEn: "Dahua · NVR · AI WizMind",
    },
    {
      id: "safety",
      icon: Flame,
      titleAr: "إنذار الحريق والسرقة",
      titleEn: "Fire & Intrusion Alarm",
      subAr: "حساسات · لوحات تحكم · إطفاء",
      subEn: "Detectors · Panels · Safety",
    },
    {
      id: "networking",
      icon: Network,
      titleAr: "الشبكات والسويتشات",
      titleEn: "Enterprise Networking",
      subAr: "PLANET · CUDY · PoE · Fiber",
      subEn: "PLANET · CUDY · PoE · Fiber",
    },
    {
      id: "wireless",
      icon: Wifi,
      titleAr: "الربط اللاسلكي والمايكروتك",
      titleEn: "Wireless & MikroTik",
      subAr: "MikroTik · Ubiquiti · AP",
      subEn: "MikroTik · Ubiquiti · AP",
    },
    {
      id: "access",
      icon: KeyRound,
      titleAr: "التحكم بالدخول والمقاسم",
      titleEn: "Access Control & PBX",
      subAr: "ZKTeco · بصمة · مقاسم هاتف",
      subEn: "ZKTeco · Biometrics · PBX",
    },
    {
      id: "computing",
      icon: Cpu,
      titleAr: "الحواسيب والتجهيزات",
      titleEn: "Computing & Hardware",
      subAr: "HP · LG · GIGABYTE · INTEL",
      subEn: "HP · LG · GIGABYTE · INTEL",
    },
  ];

  return (
    <section className="senseye-hero-bg relative overflow-hidden text-white py-14 sm:py-20">
      {/* Decorative Gold Engineering Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 -left-36 w-[460px] h-[460px] rounded-full border border-[#C9A24B]/25 shadow-[0_0_0_45px_rgba(201,162,75,0.035),0_0_0_95px_rgba(201,162,75,0.02)]"
      />

      <div className="max-w-[1200px] mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Main Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1FAF74]/15 border border-[#1FAF74]/35 text-[#bdebd5] text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-[#1FAF74]" />
              <span className="font-en tracking-wide">
                Low Current Systems · Syria
              </span>
            </div>

            <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold leading-[1.25] tracking-tight text-white">
              {isAr ? (
                <>
                  شريكك التقني الموثوق
                  <br />
                  <span className="text-[#6ee7b7]">من الفكرة إلى التشغيل</span>
                </>
              ) : (
                <>
                  Your Trusted Engineering Partner
                  <br />
                  <span className="text-[#6ee7b7]">
                    From Site Survey to Operation
                  </span>
                </>
              )}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#d7e3ec] max-w-2xl leading-relaxed">
              {isAr
                ? "توريد وتركيب وبرمجة أنظمة التيار الخفيف، الشبكات، الحماية، التحكم بالدخول والمناقصات في سوريا — بحلول هندسية تبدأ من معاينة الموقع وإعداد جداول الكميات BOQ وتنتهي بالتشغيل والكفالة والدعم."
                : "Turnkey supply, installation, and programming of CCTV, fire & intrusion alarms, enterprise networking, access control, and BOQ tenders across Syria — backed by real warranty and engineering supervision."}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#1FAF74]/20 hover:-translate-y-0.5 transition"
              >
                <span>
                  {isAr ? "اطلب استشارة هندسية الآن" : "Request Consultation"}
                </span>
                <ArrowIcon className="w-4 h-4" />
              </a>

              <a
                href="#products"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/30 bg-white/10 hover:bg-white/15 text-white font-bold text-sm sm:text-base transition"
              >
                <span>
                  {isAr ? "تصفح كتالوج المنتجات" : "Browse Product Catalog"}
                </span>
              </a>

              <a
                href="#ten"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-[#C9A24B]/40 bg-[#C9A24B]/10 hover:bg-[#C9A24B]/20 text-[#f5deb0] font-bold text-sm transition"
              >
                <FileCheck2 className="w-4 h-4 text-[#C9A24B]" />
                <span>
                  {isAr ? "ملفات المناقصات و BOQ" : "Tenders & BOQ"}
                </span>
              </a>
            </div>

            {/* 4 Key Stats */}
            <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs">
                <strong className="block text-xl sm:text-2xl font-extrabold font-en tabular-nums text-white">
                  {productCount || 810}+
                </strong>
                <span className="text-xs text-[#c7d6e2]">
                  {isAr ? "منتج ضمن الكتالوج" : "Catalog Products"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs">
                <strong className="block text-xl sm:text-2xl font-extrabold text-white">
                  {isAr ? "10 سنوات" : "10+ Years"}
                </strong>
                <span className="text-xs text-[#c7d6e2]">
                  {isAr ? "خبرة في التيار الخفيف" : "Low Current Experience"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs">
                <strong className="block text-xl sm:text-2xl font-extrabold text-white">
                  {isAr ? "سنة كاملة" : "1 Year"}
                </strong>
                <span className="text-xs text-[#c7d6e2]">
                  {isAr ? "كفالة معلنة على المنتجات" : "Declared Warranty"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs">
                <strong className="block text-xl sm:text-2xl font-extrabold font-en text-white">
                  24/7
                </strong>
                <span className="text-xs text-[#c7d6e2]">
                  {isAr ? "قنوات الدعم والتواصل" : "Technical Support"}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Architecture Quick-Nav Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#061A2B]/80 backdrop-blur-md p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-en font-bold tracking-wider text-[#C9A24B] uppercase">
                    Direct Catalog Access
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {isAr
                      ? "انتقل مباشرة إلى القسم المطلوب"
                      : "Jump Directly to System Category"}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1FAF74]/15 text-[#86efac] text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="font-en tabular-nums">
                    {datasheetCount || 572} PDF
                  </span>
                </span>
              </div>

              <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                {quickPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => onQuickJumpGroup(pillar.id)}
                      className="group text-start p-3 rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.11] hover:border-[#1FAF74]/50 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#1FAF74]/15 text-[#6ee7b7] flex items-center justify-center shrink-0 group-hover:bg-[#1FAF74] group-hover:text-white transition">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-[13px] font-bold text-white truncate">
                            {isAr ? pillar.titleAr : pillar.titleEn}
                          </div>
                          <div className="text-[11px] text-[#9fb4c7] font-en truncate">
                            {isAr ? pillar.subAr : pillar.subEn}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#b8c9d8]">
                <span>
                  {isAr
                    ? "تسعير محدث تلقائياً وفق SP-Today"
                    : "Auto-synced SYP pricing via SP-Today"}
                </span>
                <span className="font-en text-[#C9A24B] font-bold">
                  Dahua · PLANET · MikroTik
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
