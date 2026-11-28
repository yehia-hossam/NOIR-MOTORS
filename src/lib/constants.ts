import type { CarCategory, Condition, Fuel, InquiryStatus, InquiryType, PartCategory, Settings, Transmission } from "./types";

export const CAR_CATEGORY_LABEL: Record<CarCategory, string> = {
  luxury: "فاخرة", sports: "رياضية", supercar: "سوبركار", classic: "كلاسيكية", suv: "دفع رباعي فاخرة", sedan: "سيدان فاخرة",
};
export const PART_CATEGORY_LABEL: Record<PartCategory, string> = {
  engine: "المحرك", brakes: "الفرامل", suspension: "نظام التعليق", tires: "الإطارات", battery: "البطاريات",
  filters: "الفلاتر", accessories: "الإكسسوارات", exterior: "الهيكل الخارجي", interior: "المقصورة",
};
export const TRANSMISSION_LABEL: Record<Transmission, string> = { automatic: "أوتوماتيك", manual: "يدوي" };
export const FUEL_LABEL: Record<Fuel, string> = { petrol: "بنزين", diesel: "ديزل", hybrid: "هجين", electric: "كهربائي" };
export const CONDITION_LABEL: Record<Condition, string> = { new: "جديدة", used: "مستعملة" };
export const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: "جديد", contacted: "تم التواصل", in_progress: "قيد المعالجة", completed: "مكتمل", cancelled: "ملغي",
};
export const INQUIRY_TYPE_LABEL: Record<InquiryType, string> = {
  car: "استفسار سيارة", rental: "طلب تأجير", sell: "عرض سيارة للبيع", part: "استفسار قطعة", contact: "تواصل عام", order: "طلب قطع غيار",
};

/** Accent colour per category: drives hero atmosphere and highlights. */
export const CATEGORY_ACCENT: Record<CarCategory, string> = {
  luxury: "#B9A17B", sports: "#C2412D", supercar: "#D9A83A", classic: "#8A6F4D", suv: "#9AA7B1", sedan: "#6F8FB5",
};

export const DEFAULT_SETTINGS: Settings = {
  siteName: "NOIR MOTORS",
  // PLACEHOLDER ONLY. Replace in Admin > Settings or via NEXT_PUBLIC_WHATSAPP_NUMBER.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "000000000000",
  phone: "+000 000 0000",
  email: "hello@noir-motors.example",
  address: "المعرض الرئيسي — العنوان قابل للتعديل من الإعدادات",
  currency: "$",
};

/** DEMO ONLY - not secure. Credentials are visible in client code by design. */
export const DEMO_ADMIN = { email: "admin@noir.demo", password: "noir-demo" };

export const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/cars", label: "السيارات" },
  { href: "/sell", label: "بيع السيارات" },
  { href: "/rent", label: "تأجير السيارات" },
  { href: "/parts", label: "قطع الغيار" },
  { href: "/services", label: "خدماتنا" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];
