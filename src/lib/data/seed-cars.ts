import { IMG } from "../images";
import type { Car, CarCategory, Fuel, Spec, Transmission } from "../types";

interface Base {
  brand: string; model: string; year: number; price: number; category: CarCategory;
  mileage: number; transmission: Transmission; fuel: Fuel; engine: string;
  ext: string; int: string; images: string[]; featured?: boolean; sale?: boolean;
  rent?: [number, number, number]; condition?: "new" | "used"; location: string;
  pop: number; day: number; hp: string; accel: string; desc: string; features: string[];
}

const kebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function mk(b: Base, i: number): Car {
  const specs: Spec[] = [
    { label: "المحرك", value: b.engine }, { label: "القوة", value: b.hp },
    { label: "التسارع 0-100", value: b.accel }, { label: "ناقل الحركة", value: b.transmission === "automatic" ? "أوتوماتيك" : "يدوي" },
    { label: "اللون الخارجي", value: b.ext }, { label: "لون المقصورة", value: b.int },
  ];
  return {
    id: `car_${i + 1}`, slug: kebab(`${b.brand} ${b.model} ${b.year}`), brand: b.brand, model: b.model, year: b.year,
    price: b.price, category: b.category, mileage: b.mileage, transmission: b.transmission, fuel: b.fuel,
    condition: b.condition ?? (b.mileage < 500 ? "new" : "used"), engine: b.engine, exteriorColor: b.ext,
    interiorColor: b.int, description: b.desc, specs, features: b.features, images: b.images,
    featured: !!b.featured, available: true, forSale: b.sale !== false, forRent: !!b.rent,
    rentDaily: b.rent?.[0] ?? 0, rentWeekly: b.rent?.[1] ?? 0, rentMonthly: b.rent?.[2] ?? 0,
    location: b.location, popularity: b.pop, createdAt: new Date(Date.UTC(2026, 10, 20 - b.day)).toISOString(),
  };
}

const common = ["مقاعد جلدية مكيّفة", "نظام صوتي Burmester", "كاميرا 360°", "تثبيت سرعة تكيّفي", "شاشة لمس عالية الدقة", "فتحة سقف بانورامية"];

const bases: Base[] = [
  { brand: "Mercedes-Benz", model: "G 63 AMG", year: 2024, price: 285000, category: "suv", mileage: 1200, transmission: "automatic", fuel: "petrol", engine: "4.0L V8 بيتيربو", ext: "أسود أوبسيديان", int: "جلد أسود", images: [IMG.gclass, IMG.suv, IMG.interior], featured: true, rent: [1200, 7000, 24000], location: "الرياض", pop: 98, day: 1, hp: "577 حصان", accel: "4.5 ثانية", desc: "أيقونة الدفع الرباعي بتصميم لا يتغير وأداء لا يعرف التنازلات. نسخة AMG بمحرك V8 بيتيربو وعادم رياضي مميز.", features: [...common, "أقفال تفاضلية", "حزمة Night"] },
  { brand: "Porsche", model: "911 GT3", year: 2023, price: 265000, category: "sports", mileage: 3400, transmission: "manual", fuel: "petrol", engine: "4.0L فلات-6 تنفس طبيعي", ext: "أبيض كارارا", int: "ألكانتارا أسود", images: [IMG.porsche, IMG.gt, IMG.detail], featured: true, location: "دبي", pop: 95, day: 2, hp: "502 حصان", accel: "3.4 ثانية", desc: "سيارة سباق مرخصة للطريق. محرك يصل إلى 9000 دورة وناقل يدوي نادر لعشاق القيادة الخالصة.", features: ["حزمة Clubsport", "مقاعد سباق", "فرامل سيراميك PCCB", "رافعة أمامية", "Sport Chrono"] },
  { brand: "Ferrari", model: "F8 Tributo", year: 2022, price: 395000, category: "supercar", mileage: 5200, transmission: "automatic", fuel: "petrol", engine: "3.9L V8 تيربو", ext: "أحمر كورسا", int: "جلد أسود", images: [IMG.ferrari, IMG.coupe, IMG.night], featured: true, rent: [2800, 16000, 52000], location: "أبوظبي", pop: 97, day: 3, hp: "710 حصان", accel: "2.9 ثانية", desc: "هندسة مارانيلو في أنقى صورها. تسارع مذهل وصوت لا يُنسى مع تعامل دقيق في كل منعطف.", features: ["شاشة راكب", "نظام رفع المقدمة", "عجلات كربون", "مقاعد رياضية", "Apple CarPlay"] },
  { brand: "Lamborghini", model: "Huracán EVO", year: 2023, price: 335000, category: "supercar", mileage: 2100, transmission: "automatic", fuel: "petrol", engine: "5.2L V10", ext: "أصفر جيالو", int: "ألكانتارا أسود", images: [IMG.lambo, IMG.ferrari, IMG.wheel], featured: true, rent: [2500, 14500, 48000], location: "الدوحة", pop: 94, day: 4, hp: "631 حصان", accel: "2.9 ثانية", desc: "V10 تنفس طبيعي بدفع رباعي وأسلوب لا يُخطئه أحد. تجربة أدرينالين يومية.", features: ["نظام LDVI", "عادم رياضي", "عجلات 20 بوصة", "Lifting System", "حزمة داخلية رياضية"] },
  { brand: "Rolls-Royce", model: "Cullinan", year: 2023, price: 410000, category: "suv", mileage: 4800, transmission: "automatic", fuel: "petrol", engine: "6.75L V12 بيتيربو", ext: "أسود دايموند", int: "جلد كريمي", images: [IMG.suv, IMG.gclass, IMG.interior], rent: [2200, 13000, 44000], location: "دبي", pop: 90, day: 5, hp: "563 حصان", accel: "5.2 ثانية", desc: "فخامة بلا حدود. مقصورة مصنوعة يدويًا وانسيابية استثنائية على أي طريق.", features: ["Starlight Headliner", "ثلاجة مدمجة", "مقاعد المشاهدة", "أبواب كهربائية", "Spirit of Ecstasy مخفي"] },
  { brand: "Bentley", model: "Continental GT", year: 2022, price: 245000, category: "luxury", mileage: 9800, transmission: "automatic", fuel: "petrol", engine: "6.0L W12 تيربو", ext: "أزرق بيل", int: "جلد بني", images: [IMG.coupe, IMG.sedan, IMG.detail], rent: [1500, 9000, 30000], location: "الرياض", pop: 86, day: 6, hp: "626 حصان", accel: "3.7 ثانية", desc: "كوبيه سياحي يجمع بين الحِرفة البريطانية والأداء الهائل لقيادة ناعمة عبر القارات.", features: ["ساعة Breitling", "تدليك للمقاعد", "نظام Naim", "تعليق هوائي", "لوحة خشب مصقول"] },
  { brand: "Range Rover", model: "Autobiography", year: 2024, price: 215000, category: "suv", mileage: 800, transmission: "automatic", fuel: "hybrid", engine: "3.0L V6 هجين", ext: "رمادي سانتوريني", int: "جلد بيج", images: [IMG.suv, IMG.merc, IMG.interior], rent: [1100, 6500, 22000], location: "جدة", pop: 91, day: 7, hp: "510 حصان", accel: "5.6 ثانية", desc: "رمز الأناقة للدفع الرباعي بقدرات على الطرق الوعرة وهدوء مقصورة لا يضاهى.", features: [...common, "تعليق هوائي", "مقاعد خلفية تنفيذية"] },
  { brand: "Mercedes-Benz", model: "S 580", year: 2024, price: 175000, category: "sedan", mileage: 600, transmission: "automatic", fuel: "hybrid", engine: "4.0L V8 هجين خفيف", ext: "أسود", int: "جلد أبيض", images: [IMG.merc, IMG.sedan, IMG.interior], rent: [900, 5200, 17500], location: "الرياض", pop: 88, day: 8, hp: "496 حصان", accel: "4.4 ثانية", desc: "معيار الفخامة في فئة السيدان. تقنيات القيادة الذاتية ومقصورة أشبه بصالون خاص.", features: [...common, "شاشة خلفية", "Digital Light", "مقاعد مساج"] },
  { brand: "BMW", model: "760i xDrive", year: 2023, price: 155000, category: "sedan", mileage: 6400, transmission: "automatic", fuel: "petrol", engine: "4.4L V8 تيربو", ext: "رمادي برومبرغ", int: "جلد أحمر", images: [IMG.bmw, IMG.coupe, IMG.detail], location: "دبي", pop: 76, day: 9, hp: "536 حصان", accel: "4.1 ثانية", desc: "سيدان تنفيذي بأداء رياضي ودفع رباعي ذكي وقمرة تحمل بصمة BMW الفاخرة.", features: ["Theatre Screen", "Sky Lounge", "Bowers & Wilkins", "أبواب بإغلاق ناعم", "Crystal Headlights"] },
  { brand: "Porsche", model: "356 Speedster", year: 1957, price: 540000, category: "classic", mileage: 48000, transmission: "manual", fuel: "petrol", engine: "1.6L فلات-4", ext: "فضي", int: "جلد أسود", images: [IMG.classic, IMG.road, IMG.wheel], condition: "used", location: "المعرض الرئيسي", pop: 72, day: 10, hp: "75 حصان", accel: "13 ثانية", desc: "قطعة تاريخية نادرة مرمّمة بالكامل بوثائق أصلية وشهادة أصالة.", features: ["ترميم كامل", "وثائق أصلية", "محرك أصلي", "مقاعد ثنائية", "طلاء أصلي"] },
  { brand: "Mercedes-Benz", model: "300 SL Gullwing", year: 1955, price: 1450000, category: "classic", mileage: 32000, transmission: "manual", fuel: "petrol", engine: "3.0L 6 أسطوانات", ext: "فضي", int: "جلد أحمر", images: [IMG.classic, IMG.coupe, IMG.night], condition: "used", location: "المعرض الرئيسي", pop: 80, day: 11, hp: "215 حصان", accel: "8.8 ثانية", desc: "أسطورة بأبواب جناح النورس. من أندر السيارات الكلاسيكية المطلوبة عالميًا.", features: ["أبواب Gullwing", "حقن وقود مبكر", "حقائب أصلية", "ترميم متحفي", "شهادة Classic Data"] },
  { brand: "Aston Martin", model: "DB11", year: 2021, price: 165000, category: "sports", mileage: 12000, transmission: "automatic", fuel: "petrol", engine: "4.0L V8 بيتيربو", ext: "أخضر سباق", int: "جلد كراميل", images: [IMG.gt, IMG.coupe, IMG.engine], rent: [1300, 7800, 26000], location: "جدة", pop: 79, day: 12, hp: "528 حصان", accel: "4.0 ثانية", desc: "جمال بريطاني خالص وتجربة قيادة سياحية سريعة وراقية.", features: ["عادم رياضي", "مقاعد Sport Plus", "Bang & Olufsen", "كاميرا 360°", "لوحات كربون"] },
  { brand: "Audi", model: "RS e-tron GT", year: 2024, price: 150000, category: "sedan", mileage: 300, transmission: "automatic", fuel: "electric", engine: "محركان كهربائيان", ext: "رمادي ديتونا", int: "جلد أسود", images: [IMG.sedan, IMG.merc, IMG.night], rent: [850, 5000, 16500], location: "أبوظبي", pop: 82, day: 13, hp: "637 حصان", accel: "3.3 ثانية", desc: "مستقبل الأداء الكهربائي بتصميم مثير ومدى عملي وشحن سريع.", features: ["شحن 270kW", "تعليق هوائي رياضي", "Matrix LED", "Bang & Olufsen", "مقاعد RS"] },
];

export const seedCars: Car[] = bases.map(mk);
