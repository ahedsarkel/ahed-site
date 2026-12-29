import React, { useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { FAQ_ITEMS, SITE_CONFIG, SOCIAL_LINKS } from "../config/siteConfig";
import { Language } from "../types";

interface FounderAndContactProps {
  lang: Language;
  onJumpToGroup: (groupId: string) => void;
  onOpenUpgradePlan: () => void;
}

export const FounderAndContact: React.FC<FounderAndContactProps> = ({
  lang,
  onJumpToGroup,
  onOpenUpgradePlan,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [senderName, setSenderName] = useState("");
  const [inquiryTopic, setInquiryTopic] = useState("كاميرات مراقبة CCTV");
  const [inquiryDetails, setInquiryDetails] = useState("");

  const isAr = lang === "ar";

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      isAr ? "استفسار جديد من موقع SenSEyE:" : "New Inquiry via SenSEyE Website:",
      senderName.trim() ? `• ${isAr ? "الاسم" : "Name"}: ${senderName.trim()}` : "",
      `• ${isAr ? "الموضوع" : "Topic"}: ${inquiryTopic}`,
      inquiryDetails.trim()
        ? `• ${isAr ? "التفاصيل" : "Details"}: ${inquiryDetails.trim()}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const seoCards = [
    {
      group: "cctv",
      titleAr: "كاميرات المراقبة CCTV",
      titleEn: "CCTV & Video Surveillance",
      descAr:
        "حلول كاميرات مراقبة شبكية IP وHD للمنازل والمتاجر والمكاتب والمنشآت الصناعية، مع أجهزة التسجيل NVR/XVR والتخزين والمشاهدة عن بُعد.",
      descEn:
        "IP and HD surveillance systems for homes, retail, offices, and industrial plants with centralized NVR recording and mobile remote viewing.",
    },
    {
      group: "safety",
      titleAr: "إنذار الحريق والسلامة",
      titleEn: "Fire & Intrusion Safety",
      descAr:
        "أنظمة كشف وإنذار الحريق والسرقة ومكوناتها المعتمدة، مع دراسة التغطية الهندسية والتوريد والتركيب والاختبار وفق متطلبات المشروع.",
      descEn:
        "Certified fire detection, suppression, and intrusion alarm systems with coverage design, supply, installation, and field testing.",
    },
    {
      group: "networking",
      titleAr: "الشبكات والاتصالات",
      titleEn: "Networking & Fiber Infrastructure",
      descAr:
        "تجهيز الشبكات السلكية واللاسلكية، سويتشات PLANET وCUDY وراوترات MikroTik وAccess Points والفايبر والكابلات وربط الفروع.",
      descEn:
        "Structured cabling, fiber optics, PLANET & CUDY PoE switches, MikroTik routing, Ubiquiti wireless links, and branch connectivity.",
    },
    {
      group: "access",
      titleAr: "التحكم بالدخول والدوام",
      titleEn: "Access Control & Time Attendance",
      descAr:
        "حلول Access Control وأجهزة البصمة ZKTeco ومقاسم الهاتف لتنظيم صلاحيات الدخول وإدارة الحضور والانصراف بكفاءة.",
      descEn:
        "ZKTeco biometric time attendance, door access controllers, and IP/analog PBX systems for streamlined enterprise security.",
    },
  ];

  return (
    <>
      {/* Founder Section */}
      <section id="founder" className="py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="bg-white border border-[#e3ebf1] rounded-3xl p-6 sm:p-10 shadow-[0_10px_34px_rgba(10,37,64,0.045)] grid md:grid-cols-12 gap-8 items-center">
            {/* Founder Portrait */}
            <div className="md:col-span-5">
              <div className="relative rounded-2xl overflow-hidden bg-[#eaf0f4] border border-[#dce6ee] shadow-inner min-h-[290px] max-h-[430px]">
                <img
                  src="assets/founder.webp"
                  alt="م. عهد سركل، مؤسس SenSEyE Syria"
                  width={864}
                  height={1152}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full min-h-[290px] max-h-[430px] object-cover object-[center_25%]"
                />
                <div className="absolute bottom-3 inset-x-3 bg-[#0A2540]/90 backdrop-blur-md text-white px-3.5 py-2.5 rounded-xl border border-white/15 flex items-center justify-between text-xs">
                  <span className="font-bold">
                    {isAr ? "م. عهد سركل" : "Eng. Ahed Sarkel"}
                  </span>
                  <span className="text-[#6ee7b7] font-en font-bold">
                    Founder · SenSEyE
                  </span>
                </div>
              </div>
            </div>

            {/* Founder Bio */}
            <div className="md:col-span-7">
              <span className="text-xs font-en font-extrabold tracking-widest text-[#1FAF74] uppercase">
                ABOUT THE FOUNDER
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                {isAr
                  ? "م. عهد سركل — Ahed Sarkel"
                  : "Eng. Ahed Sarkel — م. عهد سركل"}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#526577] leading-relaxed">
                {isAr
                  ? "مؤسس SenSEyE Syria، بخبرة تمتد لأكثر من 10 سنوات في هندسة أنظمة التيار الخفيف وتصميم وتنفيذ مشاريع الحماية والشبكات والاتصالات والطاقة في سوريا. إشراف هندسي مباشر يبدأ من المعاينة الميدانية ودراسة الاحتياج الفعلي وإعداد جداول الكميات BOQ وصولاً إلى التنفيذ والتشغيل والكفالة."
                  : "Founder of SenSEyE Syria with over 10 years of specialized experience in low-current systems engineering, designing and executing security, networking, telecom, and power projects across Syria — providing direct supervision from site survey and BOQ design through commissioning and warranty."}
              </p>

              <div className="mt-5 grid sm:grid-cols-3 gap-2.5">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F2F7FB] text-xs font-bold text-[#0A2540]">
                  <Award className="w-4 h-4 text-[#1FAF74] shrink-0" />
                  <span>
                    {isAr ? "خبرة +10 سنوات ميدانية" : "10+ Years Experience"}
                  </span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F2F7FB] text-xs font-bold text-[#0A2540]">
                  <Wrench className="w-4 h-4 text-[#14508C] shrink-0" />
                  <span>
                    {isAr ? "معاينة وتنفيذ وبرمجة" : "Turnkey Commissioning"}
                  </span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F2F7FB] text-xs font-bold text-[#0A2540]">
                  <ShieldCheck className="w-4 h-4 text-[#C9A24B] shrink-0" />
                  <span>
                    {isAr ? "كفالة ودعم فني مستمر" : "Warranty & Tech Support"}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1FAF74] hover:bg-[#15945F] text-white font-bold text-sm transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {isAr ? "تواصل مع المؤسس مباشرة ↗" : "Contact the Founder ↗"}
                  </span>
                </a>

                <a
                  href="https://www.linkedin.com/in/ahed-sarkel-875779222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F2F7FB] hover:bg-[#e3edf6] text-[#0A2540] font-en font-bold text-xs sm:text-sm transition"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#14508C]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Brand Lion Emblem Hub */}
      <section id="contact" className="pb-14 sm:pb-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="bg-white border border-[#e3ebf1] rounded-3xl p-6 sm:p-9 shadow-[0_10px_32px_rgba(10,37,64,0.045)] grid lg:grid-cols-12 gap-8 items-center">
            {/* Lion Emblem Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-gradient-to-br from-[#f8fafb] to-[#edf3f7] border border-[#e3ebf1] p-4 flex flex-col items-center justify-center min-h-[260px]">
                <img
                  src="assets/lion.webp"
                  alt="رمز الأسد الفني لهوية SenSEyE"
                  width={1169}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-h-[290px] object-contain"
                />
                <div className="mt-2 text-center">
                  <div className="text-xs font-en font-extrabold text-[#0A2540]">
                    SenSEyE Syria Identity
                  </div>
                  <div className="text-[11px] font-en text-[#647587]">
                    We put Internet over Anything!
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels + Fast WhatsApp Composer */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <span className="text-xs font-en font-extrabold tracking-widest text-[#1FAF74] uppercase">
                  CONNECT WITH US
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                  {isAr
                    ? "تابع SenSEyE وتواصل معنا"
                    : "Connect With SenSEyE Syria"}
                </h2>
                <p className="mt-1 text-sm text-[#647587]">
                  {isAr
                    ? "للاستفسارات الفنية وطلبات التوريد والتركيب والمناقصات والدعم الفني في كافة المحافظات السورية."
                    : "For technical inquiries, equipment supply, turnkey installation, tenders, and technical support across Syria."}
                </p>

                {/* Social Links Grid */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold transition ${
                        item.primary
                          ? "bg-[#1FAF74] hover:bg-[#15945F] text-white"
                          : "bg-[#F2F7FB] hover:bg-[#0A2540] text-[#0A2540] hover:text-white"
                      }`}
                    >
                      <span>{isAr ? item.nameAr : item.nameEn}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Instant Structured WhatsApp Form */}
              <form
                onSubmit={handleQuickInquiry}
                className="bg-[#F2F7FB] border border-[#dce7f0] rounded-2xl p-4 sm:p-5 space-y-3"
              >
                <div className="text-xs font-extrabold text-[#0A2540]">
                  {isAr
                    ? "رسالة سريعة مباشرة إلى فريق الهندسة والمبيعات (واتساب):"
                    : "Quick Direct Message to Engineering & Sales (WhatsApp):"}
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={
                      isAr ? "الاسم أو اسم الشركة" : "Your Name or Company"
                    }
                    className="bg-white border border-[#d5e0e8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#0A2540] outline-none focus:border-[#1FAF74]"
                  />
                  <select
                    value={inquiryTopic}
                    onChange={(e) => setInquiryTopic(e.target.value)}
                    className="bg-white border border-[#d5e0e8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A2540] outline-none focus:border-[#1FAF74]"
                  >
                    <option value="كاميرات مراقبة CCTV">
                      {isAr ? "كاميرات مراقبة CCTV" : "CCTV Surveillance"}
                    </option>
                    <option value="شبكات وسويتشات وربط فروع">
                      {isAr ? "شبكات وسويتشات وربط فروع" : "Networking & VPN"}
                    </option>
                    <option value="إنذار حريق أو سرقة">
                      {isAr ? "إنذار حريق أو سرقة" : "Fire / Intrusion Alarm"}
                    </option>
                    <option value="بصمة دوام وتحكم دخول">
                      {isAr ? "بصمة دوام وتحكم دخول" : "Access Control & PBX"}
                    </option>
                    <option value="مناقصة / جدول كميات BOQ">
                      {isAr ? "مناقصة / جدول كميات BOQ" : "Tender / Official BOQ"}
                    </option>
                  </select>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={inquiryDetails}
                    onChange={(e) => setInquiryDetails(e.target.value)}
                    placeholder={
                      isAr
                        ? "اكتب نبذة مختصرة عن طلبك أو رقم الموديل..."
                        : "Briefly describe your project or model number..."
                    }
                    className="flex-1 bg-white border border-[#d5e0e8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#0A2540] outline-none focus:border-[#1FAF74]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#14508C] text-white font-bold text-xs sm:text-sm transition cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5 text-[#6ee7b7]" />
                    <span>{isAr ? "إرسال فوري" : "Send Now"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Technical Solutions + FAQ Section */}
      <section id="services-seo" className="py-14 bg-white border-t border-[#e3ebf1]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-en font-extrabold tracking-widest text-[#1FAF74] uppercase">
              SENSEYE SYRIA · TECHNICAL SOLUTIONS
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              {isAr
                ? "أنظمة التيار الخفيف والحلول الأمنية في سوريا"
                : "Low Current Systems & Smart Security Solutions in Syria"}
            </h2>
            <p className="mt-2 text-sm text-[#647587]">
              {isAr
                ? "SenSEyE Syria تقدم حلولاً متكاملة للمنشآت والشركات، من دراسة الاحتياج واختيار المعدات إلى التوريد والتركيب والبرمجة والتشغيل والدعم الفني."
                : "SenSEyE Syria delivers end-to-end infrastructure for enterprises and facilities — from needs assessment and hardware selection to installation, programming, and support."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {seoCards.map((card) => (
              <article
                key={card.group}
                className="bg-[#F8FAFC] border border-[#e3ebf1] rounded-2xl p-5 flex flex-col"
              >
                <h3 className="text-base font-extrabold text-[#0A2540] mb-2">
                  {isAr ? card.titleAr : card.titleEn}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#647587] leading-relaxed flex-1">
                  {isAr ? card.descAr : card.descEn}
                </p>
                <button
                  type="button"
                  onClick={() => onJumpToGroup(card.group)}
                  className="mt-4 text-start text-xs font-bold text-[#1FAF74] hover:underline cursor-pointer"
                >
                  {isAr ? "استعرض المنتجات ←" : "Explore Products →"}
                </button>
              </article>
            ))}
          </div>

          {/* FAQ Accordion + Bilingual Indexable Block */}
          <div className="grid lg:grid-cols-12 gap-8 items-start pt-6 border-t border-[#eef3f7]">
            <div className="lg:col-span-7 space-y-2.5">
              <h3 className="text-lg font-extrabold text-[#0A2540] mb-3">
                {isAr
                  ? "الأسئلة الشائعة حول التوريد والتركيب والمناقصات"
                  : "Frequently Asked Questions (Supply, Installation & Tenders)"}
              </h3>
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#e3ebf1] rounded-2xl bg-[#fafcfe] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-4 py-3.5 text-start flex items-center justify-between gap-3 font-bold text-xs sm:text-sm text-[#0A2540] cursor-pointer"
                    >
                      <span>{isAr ? faq.qAr : faq.qEn}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#1FAF74] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs sm:text-[13px] text-[#526577] leading-relaxed border-t border-[#eef3f7] pt-3">
                        {isAr ? faq.aAr : faq.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bilingual SEO Authority Block */}
            <div className="lg:col-span-5 bg-[#F2F7FB] border border-[#dce7f0] rounded-2xl p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-en font-extrabold text-[#0A2540]">
                <CheckCircle2 className="w-4 h-4 text-[#1FAF74]" />
                <span>Integrated Low Current Systems in Syria</span>
              </div>
              <p
                dir="ltr"
                className="text-left text-xs font-en text-[#4b5d6e] leading-relaxed"
              >
                SenSEyE Syria supplies and supports CCTV and IP video
                surveillance, fire alarm and intrusion detection, biometric
                access control, structured cabling, enterprise switching
                (PLANET, CUDY), wireless networking (MikroTik, Ubiquiti), fiber
                connectivity and integrated low-current systems for businesses,
                hotels, NGOs and facilities across Syria.
              </p>
              <p className="text-xs text-[#4b5d6e] leading-relaxed">
                نخدم احتياجات المشاريع في سوريا بحلول هندسية قابلة للتوسع، مع
                إعداد جداول الكميات BOQ والعروض الفنية والمالية المرفقة بالنشرات
                الرسمية PDF ومتابعة التنفيذ والتسليم والكفالة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#061A2B] text-[#b8c8d5] pt-10 pb-6">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-6 pb-7 border-b border-white/10">
            <div>
              <img
                src="assets/Senseye_logo_horizontal_reverse.png"
                alt="SenSEyE — We put Internet over Anything!"
                className="w-[185px] max-h-[56px] object-contain"
              />
              <p className="text-xs text-[#9cb1c3] mt-2">
                {isAr
                  ? "أنظمة التيار الخفيف · الحماية · الشبكات · المناقصات في سوريا"
                  : "Low Current Systems · Security · Networking · Tenders in Syria"}
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              <strong className="block text-white text-sm font-en">
                SenSEyE Low Current Systems — Syria
              </strong>
              <p>
                {isAr
                  ? "توريد · تركيب · برمجة · تشغيل · دعم فني"
                  : "Supply · Installation · Programming · Commissioning · Support"}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#86efac] hover:underline font-bold"
                >
                  {isAr
                    ? "تواصل عبر واتساب: +963 932 234 016"
                    : "WhatsApp: +963 932 234 016"}
                </a>
                <span className="text-white/25">|</span>
                <button
                  type="button"
                  onClick={onOpenUpgradePlan}
                  className="inline-flex items-center gap-1 text-[#f0d48a] hover:underline font-bold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? "عرض خطة التحديث المجانية ودليل النشر"
                      : "View Free SEO & Upgrade Plan"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8fa2b2]">
            <span>
              © {new Date().getFullYear()} SenSEyE Syria ·{" "}
              {isAr ? "جميع الحقوق محفوظة" : "All rights reserved"}
            </span>
            <span className="font-en">
              Supervised by Eng. Ahed Sarkel · Powered by Cloudflare Workers Free
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
