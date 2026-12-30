import { SITE_CONFIG } from "./siteConfig";

export interface Bilingual {
  ar: string;
  en: string;
}

export interface SmartrackPackage {
  id: string;
  nameAr: string;
  nameEn: string;
  audienceAr: string;
  audienceEn: string;
  features: Bilingual[];
}

const BASIC_FEATURES: Bilingual[] = [
  { ar: "تحديد موقع المركبة وتتبعها بشكل لحظي", en: "Locate and trace the vehicle in real time" },
  { ar: "استعراض سجل المسارات وإعادة تشغيل الرحلة", en: "Explore vehicle history and playback its route" },
  { ar: "مشاركة موقع المركبة مع الآخرين", en: "Share vehicle location with others" },
  { ar: "إشعارات فورية عبر التطبيق والبريد والرسائل النصية", en: "Instant notifications via App, email and SMS" },
  { ar: "تنبيهات أساسية: الاستغاثة SOS، فصل الجهاز، السحب، تشغيل المحرك، البطارية، السرعة", en: "Basic alarms: SOS, unplug, towing, engine start, battery level, speed" },
];

const PRO_EXTRA: Bilingual[] = [
  { ar: "تنبيه الدوران المفرط للمحرك (Idling)", en: "Excessive idling alarm" },
  { ar: "تنبيه الحركة خارج ساعات العمل", en: "Outside working-hours alarm" },
  { ar: "تحديد السياج الجغرافي وتنبيهاته", en: "Set geofences and related alarms" },
  { ar: "تحديد المسارات وتنبيهاتها", en: "Set routes and related alarms" },
  { ar: "تحديد نقاط الاهتمام (POI) وتنبيهاتها", en: "Set POIs and related alarms" },
  { ar: "مراقبة استهلاك الوقود", en: "Monitor fuel consumption" },
  { ar: "إدارة الصيانة الدورية للمركبة", en: "Manage vehicle periodic maintenance" },
  { ar: "تقارير متقدمة", en: "Advanced reporting" },
  { ar: "لوحة تحكم لمتابعة سريعة وإحصائيات", en: "Dashboard for fast monitoring and statistics" },
];

const PRO_PLUS_EXTRA: Bilingual[] = [
  { ar: "مراقبة سلوك السائق وتنبيهاته", en: "Driver behavior monitoring and alarms" },
  { ar: "تفويض السائقين والتحقق من هويتهم", en: "Driver authorization" },
  { ar: "مراقبة درجة الحرارة", en: "Temperature monitoring" },
  { ar: "مراقبة مستوى الوقود", en: "Fuel level monitoring" },
  { ar: "قراءة بيانات CAN من المركبة: السرعة، المسافة، عدد دورات المحرك، حرارة المحرك، وغيرها", en: "Vehicle CAN data: speed, mileage, engine RPM, fuel level, engine temperature and more" },
];

export const SMARTRACK_CONTENT = {
  disclaimerAr: "مرخصة رسمياً في سوريا، على مسؤولية الناشر.",
  disclaimerEn: "Officially licensed in Syria, under the publisher's responsibility.",

  heroTitleAr: "SmarTrack — تتبع المركبات وإدارة الأساطيل",
  heroTitleEn: "SmarTrack — Vehicle Tracking & Fleet Management",
  heroDescAr:
    "خدمة تتبع متقدمة للمركبات وإدارة الأساطيل، تعتمد على أحدث تقنيات Telematics وإنترنت الأشياء (IoT)، لتبسيط مراقبة الأسطول والسائقين، ورفع كفاءة التشغيل، وتوفير الطمأنينة لمالك المركبة.",
  heroDescEn:
    "An advanced vehicle tracking and fleet management service built on the latest Telematics and IoT technologies. It simplifies fleet and driver monitoring, improves operational efficiency, and gives vehicle owners peace of mind.",

  featuresTitleAr: "مزايا المنظومة",
  featuresTitleEn: "Platform Features",
  features: [
    { ar: "التتبع المباشر", en: "Live Tracking", descAr: "مواقع دقيقة وخالية من الانقطاع لأسطولك وأصولك، وتتبع المركبة المتحركة لحظياً.", descEn: "Glitch-free, precise locations of your fleet and assets, tracked in real time." },
    { ar: "التنبيهات الفورية", en: "Instant Alerts", descAr: "إشعارات فورية على الهاتف، واختيارياً عبر البريد والرسائل النصية.", descEn: "Instant push notifications on mobile, optionally via email and SMS." },
    { ar: "مراقبة سلوك السائق", en: "Driver Behavior Monitoring", descAr: "رصد مخالفات القيادة مثل التسارع والفرملة والانعطاف الحاد، وتقييم سلوك السائق.", descEn: "Detect harsh acceleration, braking and cornering, and score driver behavior." },
    { ar: "إدارة التكاليف", en: "Expense Management", descAr: "تحليل تكاليف التشغيل والسيطرة على المصاريف بسهولة.", descEn: "Analyze operational costs and manage overheads with ease." },
    { ar: "استعراض سجل المسارات", en: "History Playback", descAr: "استعراض سجل المركبة لأي فترة سابقة، وإعادة تشغيل مسارها على الخريطة.", descEn: "Browse vehicle history for any past period and replay its route on the map." },
    { ar: "إدارة الوقود", en: "Fuel Management", descAr: "مراقبة مستوى الوقود واستهلاكه، ومنع السرقة والتشغيل بلا داعي، وخفض تكلفته.", descEn: "Monitor fuel level and consumption, reduce theft and idling, and cut fuel costs." },
    { ar: "تفويض السائقين", en: "Driver Authorization", descAr: "تقييد استخدام المركبات بالأشخاص المصرح لهم، مع سجل لهوية السائق في كل رحلة.", descEn: "Restrict vehicle use to authorized persons, with driver identity logged for each trip." },
    { ar: "التقارير والتحليلات", en: "Reports & Analytics", descAr: "تقارير ورسوم بيانية عملية، وجدولة التقارير، ومقارنة المصاريف الحالية بالبيانات السابقة.", descEn: "Practical reports and charts, scheduled reports, and comparison with historical data." },
    { ar: "السياج الجغرافي", en: "Geo-fencing", descAr: "تحديد مناطق أو مسارات، وتلقي تنبيه عند دخول المركبة إليها أو خروجها منها.", descEn: "Define areas or routes and get alerted when a vehicle enters or leaves them." },
    { ar: "مراقبة درجة الحرارة", en: "Temperature Monitoring", descAr: "رصد أدنى تغيرات الحرارة وضبطها للحفاظ على المنتجات.", descEn: "Detect small temperature changes and regulate them to preserve products." },
    { ar: "تذكير الصيانة", en: "Maintenance Reminders", descAr: "أدوات سهلة لإدارة الصيانة الدورية للمركبات، مع تنبيهات عند موعدها.", descEn: "Easy tools to manage regular maintenance, with alerts when service is due." },
    { ar: "لوحة التحكم", en: "Dashboard", descAr: "لوحة سهلة الاستخدام تعرض ملخصاً إحصائياً لحالة الأسطول وتحديثاته.", descEn: "A user-friendly dashboard with summarized statistics on fleet status and updates." },
  ] as Array<{ ar: string; en: string; descAr: string; descEn: string }>,

  packagesTitleAr: "باقات الخدمة",
  packagesTitleEn: "Service Packages",
  packagesNoteAr: "السعر عند التواصل عبر واتساب",
  packagesNoteEn: "Price on request via WhatsApp",
  packages: [
    {
      id: "basic",
      nameAr: "Basic",
      nameEn: "Basic",
      audienceAr: "مناسبة للأفراد",
      audienceEn: "Recommended for individuals",
      features: BASIC_FEATURES,
    },
    {
      id: "pro",
      nameAr: "Pro",
      nameEn: "Pro",
      audienceAr: "كل ما في Basic، بالإضافة إلى:",
      audienceEn: "Everything in Basic, plus:",
      features: [...BASIC_FEATURES, ...PRO_EXTRA],
    },
    {
      id: "pro-plus",
      nameAr: "Pro+",
      nameEn: "Pro+",
      audienceAr: "مناسبة للشركات. كل ما في Pro، بالإضافة إلى:",
      audienceEn: "Recommended for enterprises. Everything in Pro, plus:",
      features: [...BASIC_FEATURES, ...PRO_EXTRA, ...PRO_PLUS_EXTRA],
    },
  ] as SmartrackPackage[],

  devicesTitleAr: "أجهزة التتبع",
  devicesTitleEn: "Tracking Devices",
  devicesDescAr: "الأجهزة المتوفرة للعمل على منصة SmarTrack، مع أسعارها وصور المنتجات ونشراتها الفنية.",
  devicesDescEn: "Devices compatible with the SmarTrack platform, with prices, product images and datasheets.",

  mobileTitleAr: "تطبيق SmarTrack للجوال",
  mobileTitleEn: "SmarTrack Mobile App",
  mobileDescAr: "متوفر لأجهزة Android وiOS، لمراقبة الأسطول من هاتفك بسهولة.",
  mobileDescEn: "Available on Android and iOS, so you can monitor your fleet from your phone.",
  mobileStoresAr: "متوفر على Google Play وApp Store",
  mobileStoresEn: "Available on Google Play and the App Store",

  ctaTitleAr: "ابدأ مع SmarTrack الآن",
  ctaTitleEn: "Get started with SmarTrack",
  ctaDescAr: "اطلب تجربة مجانية أو استفسر عن السعر والتركيب عبر واتساب.",
  ctaDescEn: "Request a free trial or ask about pricing and installation via WhatsApp.",
  ctaButtonAr: "تجربة مجانية وطلب السعر",
  ctaButtonEn: "Free Trial & Pricing",
  whatsappHref: `https://wa.me/${SITE_CONFIG.whatsapp}`,
  whatsappTextAr: "أرغب بالاستفسار عن خدمة SmarTrack لتتبع المركبات والحصول على تجربة مجانية",
  whatsappTextEn: "I would like to inquire about the SmarTrack vehicle tracking service and get a free trial",

  phoneDisplay: "(963-11) 611 9310",
  email: "info@inova-tech.co",
  loginAr: "تسجيل الدخول إلى نظام SmarTrack",
  loginEn: "Login to SmarTrack System",
  loginNoteAr: "رابط الدخول يُطلب عبر واتساب",
  loginNoteEn: "Login link available on request via WhatsApp",
};