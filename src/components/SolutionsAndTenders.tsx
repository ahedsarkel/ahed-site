import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  CloudCog,
  FileSpreadsheet,
  HardDrive,
  Hotel,
  MessageCircle,
  SlidersHorizontal,
  UtensilsCrossed,
} from "lucide-react";
import {
  SECTOR_SOLUTIONS,
  SITE_CONFIG,
  SYRIAN_CITIES,
  TENDER_ITEMS,
} from "../config/siteConfig";
import { formatSypValue } from "../services/dataService";
import { CurrencyMode, Language } from "../types";

interface SolutionsAndTendersProps {
  lang: Language;
  activeRate: number;
  currencyMode: CurrencyMode;
  onFilterDatasheetsOnly: () => void;
}

export const SolutionsAndTenders: React.FC<SolutionsAndTendersProps> = ({
  lang,
  activeRate,
  currencyMode,
  onFilterDatasheetsOnly,
}) => {
  const isAr = lang === "ar";
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  // Smart System Estimator state
  const [siteType, setSiteType] = useState("شركة / مكتب");
  const [cameras, setCameras] = useState(8);
  const [wifiAps, setWifiAps] = useState(2);
  const [needFireAlarm, setNeedFireAlarm] = useState(true);
  const [needAccessControl, setNeedAccessControl] = useState(false);
  const [city, setCity] = useState(SYRIAN_CITIES[0]);

  const sectorIcons = [Hotel, UtensilsCrossed, Building2, CloudCog];

  // Calculate practical engineering recommendation
  const recommendedNvr =
    cameras === 0
      ? 0
      : cameras <= 4
      ? 4
      : cameras <= 8
      ? 8
      : cameras <= 16
      ? 16
      : 32;
  const totalPoePorts = cameras + wifiAps + (needAccessControl ? 1 : 0);
  const recommendedSwitchPorts =
    totalPoePorts === 0
      ? 0
      : totalPoePorts <= 4
      ? 8
      : totalPoePorts <= 8
      ? 10
      : totalPoePorts <= 16
      ? 16
      : 24;
  const recommendedStorageTb =
    cameras === 0 ? 0 : cameras <= 4 ? 2 : cameras <= 8 ? 4 : cameras <= 16 ? 8 : 12;

  // Conservative indicative hardware estimate in USD
  const estimatedUsdLow =
    cameras * 42 +
    (recommendedNvr > 0 ? recommendedNvr * 11 + 65 : 0) +
    wifiAps * 45 +
    (recommendedSwitchPorts > 0 ? recommendedSwitchPorts * 9 + 35 : 0) +
    (needFireAlarm ? 180 : 0) +
    (needAccessControl ? 115 : 0);
  const estimatedUsdHigh = Math.round(estimatedUsdLow * 1.45);

  const handleSendEstimateWhatsApp = () => {
    const lines = [
      "مرحباً فريق SenSEyE، أرغب بدراسة وعرض سعر مبدئي للمشروع التالي:",
      `• نوع المنشأة: ${siteType}`,
      `• المحافظة / الموقع: ${city}`,
      `• عدد كاميرات المراقبة المطلوبة: ${cameras} كاميرا (تسجيل ${recommendedNvr} قنوات، تخزين مقترح ${recommendedStorageTb}TB)`,
      `• نقاط الواي فاي Access Points: ${wifiAps}`,
      `• سويتش PoE مقترح: ${recommendedSwitchPorts} منافذ`,
      `• منظومة إنذار حريق / سرقة: ${needFireAlarm ? "نعم" : "لا"}`,
      `• بصمة دوام وتحكم بالدخول: ${needAccessControl ? "نعم" : "لا"}`,
      `• الميزانية التقديرية للمعدات: $${estimatedUsdLow} – $${estimatedUsdHigh}`,
    ];
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
        lines.join("\n")
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* Integrated Sector Solutions */}
      <section id="solutions" className="py-14 sm:py-16">
        <span id="sol" />
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-en font-extrabold tracking-widest text-[#1FAF74] uppercase">
              INTEGRATED SOLUTIONS
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              {isAr
                ? "حلول متكاملة مصممة حسب قطاع عملك"
                : "Tailored Low-Current Solutions by Industry"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#647587]">
              {isAr
                ? "منظومات مترابطة تُصمم وفق طبيعة الموقع واحتياجات التشغيل الفعلي، بدءاً من المعاينة الهندسية والتخطيط وحتى التنفيذ والتدريب والكفالة."
                : "Interconnected systems engineered around your facility layout and operational workflow — from site survey and design to commissioning and support."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SECTOR_SOLUTIONS.map((sol, idx) => {
              const Icon = sectorIcons[idx] || Building2;
              return (
                <article
                  key={sol.id}
                  className="bg-white border border-[#e3ebf1] rounded-2xl p-5 shadow-[0_4px_20px_rgba(10,37,64,0.035)] hover:shadow-[0_14px_34px_rgba(10,37,64,0.08)] hover:border-[#1FAF74]/40 transition flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F2F7FB] text-[#0A2540] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#1FAF74]" />
                    </div>
                    <span className="text-[10px] font-en font-bold tracking-wider px-2.5 py-1 rounded-full bg-[#F2F7FB] text-[#14508C]">
                      {sol.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-[#0A2540] mb-2">
                    {isAr ? sol.titleAr : sol.titleEn}
                  </h3>

                  <p className="text-[13px] text-[#647587] leading-relaxed flex-1">
                    {isAr ? sol.descAr : sol.descEn}
                  </p>

                  <a
                    href={`https://wa.me/${
                      SITE_CONFIG.whatsapp
                    }?text=${encodeURIComponent(sol.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 pt-3 border-t border-[#eef3f7] inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1FAF74] hover:text-[#15945F] transition"
                  >
                    <span>{isAr ? sol.ctaAr : sol.ctaEn}</span>
                    <DirArrow className="w-4 h-4" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Smart Project Estimator */}
      <section id="estimator" className="pb-14 sm:pb-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="bg-white border border-[#dce7f0] rounded-3xl p-5 sm:p-8 shadow-[0_10px_32px_rgba(10,37,64,0.05)]">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 text-xs font-en font-bold text-[#14508C] bg-[#F2F7FB] px-3 py-1 rounded-full">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#1FAF74]" />
                  <span>SMART PROJECT ESTIMATOR</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#0A2540]">
                  {isAr
                    ? "مصمم المشاريع السريع — احسب متطلبات موقعك بدقيقة"
                    : "Quick System Estimator — Configure Your Site Needs"}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#647587]">
                  {isAr
                    ? "اختر عدد النقاط المطلوبة ليقترح النظام سعة جهاز التسجيل NVR وسويتش الـ PoE والتكلفة الاسترشادية للمعدات بالليرة السورية والدولار."
                    : "Adjust your required endpoints to instantly estimate NVR channels, PoE switch capacity, storage, and indicative hardware budget."}
                </p>

                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  {/* Facility Type */}
                  <div>
                    <label className="block text-xs font-bold text-[#0A2540] mb-1.5">
                      {isAr ? "نوع المنشأة" : "Facility Type"}
                    </label>
                    <select
                      value={siteType}
                      onChange={(e) => setSiteType(e.target.value)}
                      className="w-full rounded-xl border border-[#d5e0e8] bg-[#F8FAFC] px-3 py-2.5 text-sm font-semibold text-[#0A2540] outline-none focus:border-[#1FAF74]"
                    >
                      <option value="شركة / مكتب">
                        {isAr ? "شركة / مكتب إداري" : "Corporate Office"}
                      </option>
                      <option value="فندق / منشأة ضيافة">
                        {isAr ? "فندق / منشأة ضيافة" : "Hotel / Hospitality"}
                      </option>
                      <option value="مطعم / كافيه / متجر">
                        {isAr ? "مطعم / كافيه / متجر" : "Restaurant / Retail"}
                      </option>
                      <option value="مستودع / معمل صناعي">
                        {isAr ? "مستودع / معمل صناعي" : "Warehouse / Factory"}
                      </option>
                      <option value="منزل / فيلا سكنية">
                        {isAr ? "منزل / فيلا سكنية" : "Home / Villa"}
                      </option>
                      <option value="منظمة / مدرسة / مشفى">
                        {isAr ? "منظمة / مدرسة / مشفى" : "NGO / School / Clinic"}
                      </option>
                    </select>
                  </div>

                  {/* Governorate */}
                  <div>
                    <label className="block text-xs font-bold text-[#0A2540] mb-1.5">
                      {isAr ? "المحافظة" : "Governorate"}
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-[#d5e0e8] bg-[#F8FAFC] px-3 py-2.5 text-sm font-semibold text-[#0A2540] outline-none focus:border-[#1FAF74]"
                    >
                      {SYRIAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Cameras Slider */}
                  <div className="bg-[#F2F7FB] rounded-2xl p-3.5">
                    <div className="flex justify-between text-xs font-bold text-[#0A2540] mb-2">
                      <span>
                        {isAr ? "عدد كاميرات المراقبة IP" : "IP CCTV Cameras"}
                      </span>
                      <span className="font-en text-[#1FAF74] text-sm tabular-nums">
                        {cameras}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={32}
                      step={2}
                      value={cameras}
                      onChange={(e) => setCameras(Number(e.target.value))}
                      className="w-full accent-[#1FAF74] cursor-pointer"
                    />
                  </div>

                  {/* Wi-Fi AP Slider */}
                  <div className="bg-[#F2F7FB] rounded-2xl p-3.5">
                    <div className="flex justify-between text-xs font-bold text-[#0A2540] mb-2">
                      <span>
                        {isAr ? "نقاط واي فاي Access Points" : "Wi-Fi Access Points"}
                      </span>
                      <span className="font-en text-[#1FAF74] text-sm tabular-nums">
                        {wifiAps}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={12}
                      step={1}
                      value={wifiAps}
                      onChange={(e) => setWifiAps(Number(e.target.value))}
                      className="w-full accent-[#1FAF74] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Add-on Checkboxes */}
                <div className="mt-4 flex flex-wrap gap-3">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#d5e0e8] bg-white text-xs font-bold text-[#0A2540] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={needFireAlarm}
                      onChange={(e) => setNeedFireAlarm(e.target.checked)}
                      className="accent-[#1FAF74] w-4 h-4"
                    />
                    <span>
                      {isAr
                        ? "إضافة منظومة إنذار حريق / سرقة"
                        : "Include Fire / Intrusion Alarm"}
                    </span>
                  </label>

                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#d5e0e8] bg-white text-xs font-bold text-[#0A2540] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={needAccessControl}
                      onChange={(e) => setNeedAccessControl(e.target.checked)}
                      className="accent-[#1FAF74] w-4 h-4"
                    />
                    <span>
                      {isAr
                        ? "إضافة جهاز بصمة دوام / تحكم دخول"
                        : "Include Biometric Access Control"}
                    </span>
                  </label>
                </div>
              </div>

              {/* Output Summary Card */}
              <div className="lg:col-span-5 bg-[#0A2540] text-white rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs font-bold text-[#9ef0c8]">
                    {isAr
                      ? "التوصية الهندسية المبدئية"
                      : "Recommended Architecture"}
                  </span>
                  <HardDrive className="w-4 h-4 text-[#C9A24B]" />
                </div>

                <div className="mt-4 space-y-2.5 text-xs sm:text-[13px]">
                  <div className="flex justify-between py-1.5 border-b border-white/10">
                    <span className="text-[#c7d6e2]">
                      {isAr ? "جهاز التسجيل المقترح:" : "Suggested NVR:"}
                    </span>
                    <strong className="font-en">
                      {recommendedNvr > 0 ? `${recommendedNvr}-Channel IP NVR` : "—"}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/10">
                    <span className="text-[#c7d6e2]">
                      {isAr ? "سويتش الشبكة والطاقة:" : "PoE Switch:"}
                    </span>
                    <strong className="font-en">
                      {recommendedSwitchPorts > 0
                        ? `${recommendedSwitchPorts}-Port Gigabit PoE`
                        : "—"}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/10">
                    <span className="text-[#c7d6e2]">
                      {isAr ? "سعة التخزين المقترحة:" : "Surveillance HDD:"}
                    </span>
                    <strong className="font-en">
                      {recommendedStorageTb > 0 ? `${recommendedStorageTb} TB` : "—"}
                    </strong>
                  </div>
                </div>

                <div className="mt-4 p-3.5 rounded-xl bg-white/[0.07] border border-white/10">
                  <div className="text-[11px] text-[#c7d6e2]">
                    {isAr
                      ? "النطاق الاسترشادي لتكلفة المعدات (حسب الموديل):"
                      : "Indicative Equipment Range (by model tier):"}
                  </div>
                  <div className="mt-1 text-lg sm:text-xl font-extrabold font-en text-[#6ee7b7] tabular-nums">
                    ${estimatedUsdLow.toLocaleString("en-US")} – $
                    {estimatedUsdHigh.toLocaleString("en-US")}
                  </div>
                  <div className="text-xs text-[#dce8f1] tabular-nums mt-0.5">
                    ≈{" "}
                    {formatSypValue(
                      estimatedUsdLow,
                      activeRate,
                      currencyMode,
                      lang
                    )}{" "}
                    –{" "}
                    {formatSypValue(
                      estimatedUsdHigh,
                      activeRate,
                      currencyMode,
                      lang
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSendEstimateWhatsApp}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold text-sm transition cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {isAr
                      ? "اطلب عرض سعر مفصل لهذه المنظومة"
                      : "Request Detailed Quote on WhatsApp"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tenders & Procurement Section */}
      <section id="ten" className="pb-14 sm:pb-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="senseye-tender-bg relative overflow-hidden rounded-3xl p-6 sm:p-10 text-white shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-20 w-72 h-72 rounded-full border border-[#C9A24B]/30 shadow-[0_0_0_30px_rgba(201,162,75,0.04),0_0_0_65px_rgba(201,162,75,0.025)]"
            />

            <div className="relative z-10">
              <span className="text-xs font-en font-extrabold tracking-widest text-[#6ee7b7] uppercase">
                TENDERS & PROCUREMENT
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-white">
                {isAr
                  ? "المناقصات — حكومية / جمعيات / منظمات دولية"
                  : "Tenders — Government, NGOs & International Organizations"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#d1dce5] max-w-3xl">
                {isAr
                  ? "ننفذ مناقصات التوريد والتركيب والتشغيل بملف فني ومالي منظم، مع إرفاق النشرات الفنية الرسمية (Datasheets PDF) ومطابقة المواصفات والتوثيق والاختبار الميداني والتسليم."
                  : "We execute turnkey supply, installation, and commissioning tenders with structured technical and financial proposals, official manufacturer PDF datasheets, testing, and SLA support."}
              </p>

              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {TENDER_ITEMS.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e6eef4] bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1FAF74] shrink-0 mt-0.5" />
                    <span>{isAr ? item.ar : item.en}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${
                    SITE_CONFIG.whatsapp
                  }?text=${encodeURIComponent(
                    "أرسل لكم دفتر شروط مناقصة / طلب عرض سعر رسمي BOQ"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold text-sm transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {isAr
                      ? "إرسال دفتر الشروط عبر واتساب ↗"
                      : "Send Tender RFP via WhatsApp ↗"}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={onFilterDatasheetsOnly}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 text-[#C9A24B]" />
                  <span>
                    {isAr
                      ? "تصفح المنتجات المرفقة بنشرة PDF (572+)"
                      : "Browse Products with PDF Datasheets (572+)"}
                  </span>
                </button>

                <span className="text-xs text-[#b9c9d6]">
                  {isAr
                    ? "يمكنك إرسال ملف PDF أو جدول Excel لبدء المراجعة الفورية."
                    : "Send PDF or Excel BOQ files directly for immediate engineering review."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
