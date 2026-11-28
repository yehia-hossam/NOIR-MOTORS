import { IMG } from "../images";
import type { Part, PartCategory } from "../types";

type Row = [string, string, string, number, PartCategory, string[], number, string, string];

const rows: Row[] = [
  ["طقم فرامل سيراميك أمامي", "Brembo", "BRM-CER-F01", 4200, "brakes", ["Porsche 911", "Mercedes AMG"], 6, "أقراص وتيل سيراميك كربوني لأداء ثابت وتبريد فائق.", IMG.wheel],
  ["تيل فرامل خلفي رياضي", "Brembo", "BRM-PAD-R22", 380, "brakes", ["BMW M", "Audi RS"], 24, "تيل رياضي بعمر طويل وأقل غبار.", IMG.detail],
  ["أقراص فرامل مثقبة 380مم", "Zimmermann", "ZIM-DSC-380", 920, "brakes", ["Mercedes S-Class", "BMW 7"], 12, "أقراص مثقبة لتبريد أفضل.", IMG.wheel],
  ["فلتر زيت أصلي", "Mann-Filter", "MNF-OIL-301", 28, "filters", ["Mercedes", "BMW", "Audi"], 120, "فلتر زيت عالي الكفاءة بمواصفات المصنع.", IMG.engine],
  ["فلتر هواء محرك رياضي", "K&N", "KN-AIR-5509", 95, "filters", ["Porsche 911", "Mercedes AMG"], 40, "فلتر قابل للغسل يزيد تدفق الهواء.", IMG.engine],
  ["فلتر مقصورة كربوني", "Bosch", "BSH-CAB-77", 32, "filters", ["Range Rover", "Audi"], 80, "ينقي الهواء ويحجز الروائح والغبار.", IMG.interior],
  ["إطار Pilot Sport 4S 295/30R20", "Michelin", "MCH-PS4S-295", 640, "tires", ["Porsche 911", "Ferrari", "Lamborghini"], 16, "إطار أداء فائق بتماسك استثنائي.", IMG.tire],
  ["إطار Scorpion 275/45R21", "Pirelli", "PIR-SCO-275", 520, "tires", ["Range Rover", "G-Class"], 20, "إطار للدفع الرباعي الفاخر بهدوء وتماسك.", IMG.tire],
  ["إطار Winter Sottozero 245/40R19", "Pirelli", "PIR-WSZ-245", 410, "tires", ["Mercedes S-Class", "Audi"], 0, "إطار شتوي للأجواء الباردة.", IMG.tire],
  ["بطارية AGM 105Ah", "Varta", "VRT-AGM-105", 340, "battery", ["Mercedes", "BMW", "Range Rover"], 30, "بطارية AGM لأنظمة Start-Stop.", IMG.garage],
  ["شاحن بطارية ذكي 12V", "CTEK", "CTK-MXS-5", 120, "battery", ["جميع السيارات"], 50, "شاحن ومعالج للبطاريات بوضع الصيانة.", IMG.garage],
  ["مجموعة شمعات إشعال إيريديوم", "NGK", "NGK-IRD-V8", 160, "engine", ["Mercedes AMG V8", "BMW V8"], 35, "شمعات طويلة العمر لاحتراق أنظف.", IMG.engine],
  ["طقم سيور ومضخة مياه", "Gates", "GTS-TBK-884", 540, "engine", ["Audi", "Porsche Cayenne"], 9, "طقم صيانة كامل بمواصفات المصنع.", IMG.engine],
  ["عادم رياضي تيتانيوم", "Akrapovič", "AKR-TI-911", 5800, "engine", ["Porsche 911"], 3, "نظام عادم تيتانيوم خفيف مع صوت عميق.", IMG.engine],
  ["مساعدات هوائية أمامية", "Bilstein", "BIL-AIR-FR", 1850, "suspension", ["Range Rover", "Mercedes S-Class"], 7, "مساعدات تعوّض الاهتزاز وترفع الراحة.", IMG.road],
  ["طقم نوابض منخفضة رياضية", "KW", "KW-SPR-V3", 1450, "suspension", ["BMW M", "Audi RS"], 5, "تحكم أفضل وانخفاض محسوب.", IMG.road],
  ["مصدّ أمامي كربوني", "Vorsteiner", "VOR-CF-BUMP", 3900, "exterior", ["Lamborghini Huracán"], 2, "قطعة كربون خفيفة بتصميم رياضي.", IMG.detail],
  ["جناح خلفي كربوني", "Mansory", "MAN-CF-WING", 2600, "exterior", ["Mercedes G-Class"], 4, "جناح مصنوع من ألياف الكربون.", IMG.gclass],
  ["مرآة جانبية كربونية", "Novitec", "NOV-CF-MIR", 780, "exterior", ["Ferrari", "Lamborghini"], 10, "أغطية مرايا كربونية.", IMG.detail],
  ["سجاد مقصورة جلد مخصص", "Lloyd Mats", "LLY-MAT-LUX", 420, "interior", ["Mercedes S-Class", "BMW 7"], 18, "سجاد جلدي بخياطة يدوية.", IMG.interior],
  ["غطاء مقود جلد ألكانتارا", "Novitec", "NOV-STW-AL", 350, "interior", ["Porsche", "Audi"], 15, "مقود بملمس ألكانتارا ناعم.", IMG.interior],
  ["حقيبة سفر مخصصة للسيارة", "Porsche Design", "PD-LUG-SET", 1750, "accessories", ["Porsche"], 8, "طقم حقائب مصمم لمساحة الصندوق.", IMG.garage],
  ["غطاء سيارة داخلي مخملي", "Covercraft", "CVR-IND-PRM", 290, "accessories", ["جميع السيارات"], 25, "حماية من الغبار للعرض والتخزين.", IMG.night],
  ["كاميرا تسجيل أمامية وخلفية", "Thinkware", "THK-DASH-4K", 260, "accessories", ["جميع السيارات"], 40, "تسجيل 4K مع GPS.", IMG.road],
];

export const seedParts: Part[] = rows.map((r, i) => ({
  id: `part_${i + 1}`,
  slug: r[2].toLowerCase(),
  name: r[0], brand: r[1], partNumber: r[2], price: r[3], category: r[4], compatibility: r[5],
  stock: r[6], description: r[7], image: r[8], popularity: 100 - ((i * 7) % 60),
  createdAt: new Date(Date.UTC(2026, 9, 28 - i)).toISOString(),
}));
