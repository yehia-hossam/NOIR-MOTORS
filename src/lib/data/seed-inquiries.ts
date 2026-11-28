import type { Inquiry } from "../types";

const d = (day: number) => new Date(Date.UTC(2026, 10, day, 9, 30)).toISOString();

export const seedInquiries: Inquiry[] = [
  { id: "inq_1", type: "car", name: "خالد المنصور", phone: "+966 50 000 1111", subject: "Mercedes-Benz G 63 AMG 2024", message: "هل السيارة متاحة للمعاينة هذا الأسبوع؟", status: "new", createdAt: d(26), payload: { carSlug: "mercedes-benz-g-63-amg-2024" } },
  { id: "inq_2", type: "rental", name: "نورة العتيبي", phone: "+971 50 000 2222", subject: "Ferrari F8 Tributo 2022", message: "احتفال بمناسبة خاصة", status: "contacted", createdAt: d(25), payload: { pickup: "2026-12-05", returnDate: "2026-12-08", vehicle: "Ferrari F8 Tributo 2022" } },
  { id: "inq_3", type: "sell", name: "عمر الحداد", phone: "+974 50 000 3333", subject: "BMW M5 2020", message: "حالة ممتازة، صيانة وكالة كاملة.", status: "in_progress", createdAt: d(24), payload: { brand: "BMW", model: "M5", year: "2020", mileage: "38000", price: "72000" } },
  { id: "inq_4", type: "part", name: "سلمان الدوسري", phone: "+966 55 000 4444", subject: "طقم فرامل سيراميك أمامي", message: "هل يناسب بورش 911 GT3؟", status: "completed", createdAt: d(22), payload: {} },
  { id: "inq_5", type: "contact", name: "ريم الشامسي", phone: "+971 55 000 5555", subject: "تواصل عام", message: "أبحث عن سيارة كلاسيكية محددة، هل تقدمون خدمة الاستقدام؟", status: "new", createdAt: d(21), payload: {} },
  { id: "inq_6", type: "order", name: "فيصل الغامدي", phone: "+966 54 000 6666", subject: "طلب قطع غيار (2 عنصر)", message: "الشحن إلى جدة", status: "cancelled", createdAt: d(18), payload: { total: "1,250", items: "فلتر هواء x2; بطارية AGM x1", city: "جدة" } },
];
