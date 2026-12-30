export const SITE_CONFIG = {
  siteUrl: "https://ahed-site.ahed-sarkel.workers.dev/",
  sheetId: "1steSiFdHHt7p6t6rtZyZgUr80ZIhkoV5",
  rateUrl: "https://dollar-rate.ahed-sarkel.workers.dev/",
  spTodayUrl: "https://sp-today.com/",
  whatsapp: "963932234016",
  cacheHours: 6,
  defaultRate: 142,
  sheetNames: [
    "كاميرات المراقبة",
    "منظومات إنذار حريق",
    "أنظمة الاطفاء",
    "أنظمة إنذار السرقة",
    "أنظمة التحكم بالدخول والدوام",
    "مقاسم الهاتف",
    "الشبكات اللاسلكية",
    "أنظمة الصوت",
    "قسم التجهيزات الشبكية",
    "قسم الكابلات",
    "الكمبيوتر وملحقاته",
    "Switch",
    "Access point Wifi",
    "TECHNOLINE",
    "PLANET",
    "CUDY",
    "DATO",
    "HP",
    "ZKTeco",
    "INTEL",
    "GIGABYTE",
    "ASUS",
    "LG",
    "ZOTAC",
    "UBIQUITI",
    "MikroTik",
	"smartrack",
  ],
} as const;

export interface MacroGroup {
  id: string;
  labelAr: string;
  labelEn: string;
  categories: string[];
}

export const MACRO_GROUPS: MacroGroup[] = [
  {
    id: "all",
    labelAr: "الكل",
    labelEn: "All Products",
    categories: [],
  },
  {
    id: "cctv",
    labelAr: "كاميرات المراقبة CCTV",
    labelEn: "CCTV & Surveillance",
    categories: ["كاميرات المراقبة"],
  },
  {
    id: "safety",
    labelAr: "إنذار الحريق والسرقة",
    labelEn: "Fire & Intrusion Alarm",
    categories: ["منظومات إنذار حريق", "أنظمة الاطفاء", "أنظمة إنذار السرقة"],
  },
  {
    id: "networking",
    labelAr: "الشبكات والسويتشات",
    labelEn: "Switches & Networking",
    categories: [
      "PLANET",
      "CUDY",
      "Switch",
      "قسم التجهيزات الشبكية",
      "قسم الكابلات",
      "TECHNOLINE",
      "DATO",
    ],
  },
  {
    id: "wireless",
    labelAr: "الواي فاي والمايكروتك",
    labelEn: "Wireless, Ubiquiti & MikroTik",
    categories: ["MikroTik", "UBIQUITI", "الشبكات اللاسلكية", "Access point Wifi"],
  },
  {
    id: "access",
    labelAr: "البصمة والمقاسم والصوت",
    labelEn: "Access, PBX & Audio",
    categories: ["أنظمة التحكم بالدخول والدوام", "ZKTeco", "مقاسم الهاتف", "أنظمة الصوت"],
  },
  {
    id: "computing",
    labelAr: "الحواسيب والعتاد",
    labelEn: "PCs, Monitors & Hardware",
    categories: [
      "HP",
      "GIGABYTE",
      "LG",
      "INTEL",
      "ZOTAC",
      "ASUS",
      "الكمبيوتر وملحقاته",
    ],
  },
    {
    id: "tracking",
    labelAr: "تتبع المركبات SmarTrack",
    labelEn: "SmarTrack Vehicle Tracking",
    categories: ["smartrack"],
  },
];

export const SECTOR_SOLUTIONS = [
  {
    id: "hotels",
    badge: "HOSPITALITY",
    titleAr: "الفنادق والضيافة",
    titleEn: "Hotels & Hospitality",
    descAr:
      "كاميرات IP ذكية، واي فاي للنزلاء مع فصل الشبكات VLAN، أنظمة الصوت والإذاعة المركزية، أقفال والتحكم بالدخول، التسجيل المركزي والطاقة الاحتياطية.",
    descEn:
      "Smart IP CCTV, guest Wi-Fi with VLAN isolation, public address audio, smart access control, centralized NVR recording and backup power.",
    ctaAr: "اطلب دراسة للمشروع",
    ctaEn: "Request Project Study",
    waText: "أرغب بدراسة حلول تيار خفيف وشبكات لفندق / منشأة ضيافة",
  },
  {
    id: "restaurants",
    badge: "F&B · RETAIL",
    titleAr: "المطاعم والكافيهات والمتاجر",
    titleEn: "Restaurants, Cafes & Retail",
    descAr:
      "ربط نقاط البيع وطابعات المطبخ، كاميرات عالية الدقة للمطبخ والصالة والكاشير، نظام صوت موزع، شبكة ضيوف مستقلة وأنظمة إنذار.",
    descEn:
      "POS & printer networking, high-definition kitchen/cashier CCTV, zoned ambient audio, isolated guest Wi-Fi and intrusion protection.",
    ctaAr: "اطلب عرض سعر",
    ctaEn: "Request Quotation",
    waText: "أرغب بعرض سعر لأنظمة مطعم / كافيه / متجر",
  },
  {
    id: "corporate",
    badge: "ENTERPRISE",
    titleAr: "الشركات والمكاتب والمصانع",
    titleEn: "Enterprises, Offices & Plants",
    descAr:
      "داتا سنتر مصغر، مقاسم IP PBX، بصمة دوام وتحكم بالأبواب، كابلات هيكلية وفايبر، سويتشات PoE إدارية وإعداد جداول كميات BOQ.",
    descEn:
      "Micro data centers, IP PBX telephony, biometric attendance & access control, structured cabling & fiber, managed PoE switches & BOQ.",
    ctaAr: "اطلب عرض سعر للشركات",
    ctaEn: "Request Corporate Quote",
    waText: "أرغب بدراسة وعرض سعر لحلول شركة / مصنع",
  },
  {
    id: "cloud",
    badge: "CLOUD & VPN",
    titleAr: "الربط الشبكي والبرمجيات والسحابة",
    titleEn: "VPN, Cloud & Software Systems",
    descAr:
      "ربط الفروع عبر أنفاق VPN مشفرة (MikroTik)، تخزين سحابي خاص، تسجيل ومراقبة مركزية للكاميرات عن بعد، وأنظمة محاسبة ومخزون.",
    descEn:
      "Encrypted multi-branch MikroTik VPN links, private cloud storage, centralized remote VMS monitoring, web apps and inventory/ERP systems.",
    ctaAr: "اطلب استشارة تقنية",
    ctaEn: "Request Tech Consultation",
    waText: "أرغب باستشارة تقنية حول ربط الفروع / السحابة / البرمجيات",
  },
];

export const TENDER_ITEMS = [
  {
    ar: "دراسة دفتر الشروط الفني والشروط العامة بدقة هندسية",
    en: "Thorough engineering review of RFP technical & general terms",
  },
  {
    ar: "إعداد جدول الكميات BOQ ومطابقة المواصفات القياسية",
    en: "Detailed Bill of Quantities (BOQ) & specification compliance matrix",
  },
  {
    ar: "تجهيز الثبوتيات والنشرات الفنية الرسمية PDF والخبرات السابقة",
    en: "Official manufacturer PDF datasheets, certificates & past portfolio",
  },
  {
    ar: "تقديم عرض فني مطابق وعرض مالي مفصل بنداً بنداً",
    en: "Itemized compliant technical proposal & transparent financial offer",
  },
  {
    ar: "توريد وتركيب وبرمجة ومعايرة واختبار ميداني شامل",
    en: "Turnkey supply, installation, programming, calibration & site testing",
  },
  {
    ar: "تدريب الكادر التشغيلي ومحضر استلام رسمي وعقد صيانة",
    en: "Staff training, formal handover protocol & SLA maintenance contracts",
  },
];

export const SOCIAL_LINKS = [
  {
    nameAr: "واتساب مباشر",
    nameEn: "WhatsApp Direct",
    href: "https://wa.me/963932234016",
    handle: "+963 932 234 016",
    primary: true,
  },
  {
    nameAr: "فيسبوك",
    nameEn: "Facebook",
    href: "https://www.facebook.com/ahed.sarkel/",
    handle: "@ahed.sarkel",
  },
  {
    nameAr: "تيليغرام",
    nameEn: "Telegram",
    href: "https://t.me/ahed_sarkel",
    handle: "@ahed_sarkel",
  },
  {
    nameAr: "إنستغرام",
    nameEn: "Instagram",
    href: "https://www.instagram.com/ahed.sarkel",
    handle: "@ahed.sarkel",
  },
  {
    nameAr: "LinkedIn",
    nameEn: "LinkedIn",
    href: "https://www.linkedin.com/in/ahed-sarkel-875779222",
    handle: "Ahed Sarkel",
  },
  {
    nameAr: "GitHub",
    nameEn: "GitHub",
    href: "https://github.com/ahedsarkel",
    handle: "ahedsarkel",
  },
];

export const FAQ_ITEMS = [
  {
    qAr: "كيف يتم تحديث أسعار المنتجات بالليرة السورية عبر SP-Today؟",
    aAr: "يعتمد الموقع تسعير المنتجات المرجعي بالدولار الأمريكي ($)، ويقوم تلقائياً بجلب سعر الصرف المحدث من نشرة موقع الليرة اليوم (SP-Today) عبر خادم سحابي سريع مع حفظ مؤقت ذكي لمدة 6 ساعات، ويتيح لك التبديل الفوري بين عرض الليرة السورية الجديدة والقديمة.",
    qEn: "How are Syrian Pound (SYP) prices updated via SP-Today?",
    aEn: "Products maintain a stable USD ($) reference price and automatically convert to SYP using live SP-Today rates via our Cloudflare Worker endpoint (with 6-hour smart caching), allowing instant switching between New SYP and Old SYP.",
  },
  {
    qAr: "هل تشمل خدماتكم التركيب والبرمجة والكفالة أم التوريد فقط؟",
    aAr: "نوفر الخيارين حسب رغبة العميل: التوريد المباشر للمعدات مع كفالة معلنة لمدة سنة كاملة، أو التنفيذ المتكامل (مفتاح باليد) شاملاً المعاينة الميدانية، التمديد، التركيب، البرمجة، التشغيل والتدريب بإشراف م. عهد سركل.",
    qEn: "Do you offer turnkey installation and warranty or supply only?",
    aEn: "We provide both: direct equipment supply backed by a declared 1-year warranty, or full turnkey engineering (site survey, cabling, installation, programming, commissioning and staff training) supervised by Eng. Ahed Sarkel.",
  },
  {
    qAr: "كيف يمكن للشركات والمنظمات طلب عرض سعر رسمي أو جدول كميات BOQ؟",
    aAr: "يمكنك إضافة الأصناف المطلوبة مباشرة إلى السلة وتحديد الكميات ثم طباعة (عرض سعر مبدئي / BOQ) بصيغة جاهزة للطباعة أو PDF، أو إرسال دفتر الشروط مباشرة عبر واتساب لمراجعته وإعداد العرضين الفني والمالي.",
    qEn: "How can companies or NGOs request a formal BOQ quotation?",
    aEn: "You can add items with quantities to the Smart Cart to generate an instant printable BOQ/Quotation PDF, or send your RFP/tender document directly via WhatsApp for full technical and financial proposal preparation.",
  },
  {
    qAr: "هل تتوفر النشرات الفنية الرسمية (Datasheets PDF) للمطابقة في المناقصات؟",
    aAr: "نعم، أكثر من 570 منتجاً ضمن الكتالوج مرفق برابط مباشر للنشرة الفنية الرسمية (PDF Datasheet) من الشركة المصنعة مثل Dahua وPLANET وCUDY وMikroTik وZKTeco لغايات المطابقة الهندسية والمناقصات.",
    qEn: "Are official manufacturer PDF datasheets available for tender compliance?",
    aEn: "Yes, over 570 products in our catalog include direct official PDF datasheets from manufacturers like Dahua, PLANET, CUDY, MikroTik, and ZKTeco for engineering approval and tender submissions.",
  },
];

export const SYRIAN_CITIES = [
  "دمشق وريفها",
  "حلب",
  "حمص",
  "حماة",
  "اللاذقية",
  "طرطوس",
  "درعا",
  "السويداء",
  "إدلب",
  "دير الزور",
  "الحسكة",
  "الرقة",
  "أخرى",
];
