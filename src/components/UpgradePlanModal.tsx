import React from "react";
import { CheckCircle2, Rocket, SearchCheck, Sparkles, X } from "lucide-react";
import { Language } from "../types";
import { DeploymentGuide } from "./DeploymentGuide";

interface UpgradePlanModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export const UpgradePlanModal: React.FC<UpgradePlanModalProps> = ({ isOpen, lang, onClose }) => {
  if (!isOpen) return null;
  const isAr = lang === "ar";

  return (
    <div role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} className="fixed inset-0 z-50 bg-[#03111d]/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl border border-[#e3ebf1]">
        <div className="sticky top-0 z-10 bg-[#0A2540] text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#C9A24B]" />
            <div>
              <h3 className="text-base sm:text-lg font-extrabold">{isAr ? "خطة التحديث المجانية والنشر على Cloudflare" : "Free Upgrade & Cloudflare Deployment Plan"}</h3>
              <p className="text-[11px] text-[#b8c9d8]">SenSEyE Syria · Cloudflare Workers Free · Google Sheets · SP-Today</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label={isAr ? "إغلاق" : "Close"} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-5 sm:p-6 space-y-6 text-xs sm:text-sm text-[#334658]">
          <DeploymentGuide lang={lang} />

          <div className="bg-[#F2F7FB] border border-[#dce7f0] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center gap-2 font-extrabold text-[#0A2540] text-sm sm:text-base mb-3">
              <Rocket className="w-4 h-4 text-[#1FAF74]" />
              <span>{isAr ? "التحسينات المنفذة في هذه النسخة (مجاناً 100%)" : "Upgrades implemented in this build (100% free)"}</span>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1FAF74] shrink-0 mt-0.5" /><span><strong>{isAr ? "تطوير ربط SP-Today للعملة:" : "SP-Today exchange-rate integration:"}</strong> {isAr ? "عرض سعري الشراء والمبيع معاً، اعتماد سعر المبيع للتسعير التجاري، إضافة التبديل بين الليرة الجديدة والقديمة (×100)، وحاسبة تحويل سريعة." : "Buy and sell rates, new/old SYP switching, and a quick currency converter."}</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1FAF74] shrink-0 mt-0.5" /><span><strong>{isAr ? "ترقية السلة إلى مولّد عروض أسعار BOQ:" : "Smart BOQ cart:"}</strong> {isAr ? "دمج المنتجات المتكررة مع أزرار كمية (+ / -)، اختيار توريد فقط أو توريد وتركيب، وطباعة / حفظ عرض سعر PDF بشعار SenSEyE." : "Merged quantities, supply/installation options, and printable PDF quotations."}</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1FAF74] shrink-0 mt-0.5" /><span><strong>{isAr ? "تطوير محرك بحث الكتالوج (810 منتجات):" : "Enhanced 810-product catalog:"}</strong> {isAr ? "بحث متعدد الكلمات، فلتر النشرات الفنية PDF (572 منتجاً)، فرز بالسعر، ومقارنة حتى 3 منتجات جنباً إلى جنب." : "Multi-keyword search, PDF filters, price sorting, and side-by-side comparison."}</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1FAF74] shrink-0 mt-0.5" /><span><strong>{isAr ? "مصمم المشاريع السريع واللغة الإنجليزية:" : "Project estimator and bilingual interface:"}</strong> {isAr ? "أداة تفاعلية لحساب متطلبات الكاميرات والـ NVR والـ PoE، مع تبديل كامل للغة الإنجليزية لخدمة مناقصات المنظمات الدولية." : "Interactive CCTV, NVR, and PoE planning with Arabic/English switching."}</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1FAF74] shrink-0 mt-0.5" /><span><strong>{isAr ? "الحفاظ على الهوية الأصلية:" : "Original branding preserved:"}</strong> {isAr ? "الشعارات الأصلية بألوانها، خطوط Sansation، وصورتا founder.webp وlion.webp محفوظة في مجلد assets." : "Original logos, Sansation fonts, founder.webp, and lion.webp are preserved in assets/."}</span></li>
            </ul>
          </div>

          <div className="border border-[#e3ebf1] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center gap-2 font-extrabold text-[#0A2540] text-sm sm:text-base mb-3"><SearchCheck className="w-4 h-4 text-[#14508C]" /><span>{isAr ? "خطوات مجانية لتحسين الظهور في Google" : "Free Google SEO & local discovery steps"}</span></div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#fafcfe] border border-[#e6eef5]"><div className="font-bold text-[#0A2540] mb-1">{isAr ? "أ. Google Business Profile (مجاني)" : "A. Google Business Profile (free)"}</div><p className="text-xs text-[#647587]">{isAr ? "أنشئ نشاطاً تجارياً باسم SenSEyE Syria واربطه بالموقع ورقم الواتساب وصور المؤسس والأسد لتحسين الظهور المحلي في سوريا." : "Create a SenSEyE Syria business profile linked to your site, WhatsApp, and original brand images."}</p></div>
              <div className="p-3.5 rounded-xl bg-[#fafcfe] border border-[#e6eef5]"><div className="font-bold text-[#0A2540] mb-1">{isAr ? "ب. خريطة الموقع المحدثة" : "B. Updated sitemap"}</div><p className="text-xs text-[#647587]">{isAr ? "تم تحديث sitemap.xml مع خريطة الصور لأرشفة صورة المؤسس م. عهد سركل وشعار الأسد في بحث صور Google." : "sitemap.xml includes image entries for the founder portrait and lion emblem."}</p></div>
              <div className="p-3.5 rounded-xl bg-[#fafcfe] border border-[#e6eef5]"><div className="font-bold text-[#0A2540] mb-1">{isAr ? "ج. روابط مباشرة للمنتجات" : "C. Shareable product URLs"}</div><p className="text-xs text-[#647587]">{isAr ? "يمكن مشاركة رابط كل منتج مباشرة عبر واتساب وفيسبوك وتيليغرام مع فتح تفاصيله تلقائياً." : "Share direct product links via WhatsApp, Facebook, and Telegram; product details open automatically."}</p></div>
              <div className="p-3.5 rounded-xl bg-[#fafcfe] border border-[#e6eef5]"><div className="font-bold text-[#0A2540] mb-1">{isAr ? "د. تحليلات Cloudflare المجانية" : "D. Free Cloudflare analytics"}</div><p className="text-xs text-[#647587]">{isAr ? "فعّل Cloudflare Web Analytics لمعرفة الأقسام الأكثر زيارة دون اشتراك مدفوع أو تأثير كبير على سرعة الموقع." : "Enable Cloudflare Web Analytics to track popular sections without a paid subscription."}</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
