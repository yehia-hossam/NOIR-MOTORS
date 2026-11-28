import { z } from "zod";

const phone = z.string().trim().regex(/^[+\d][\d\s-]{6,17}$/, "رقم هاتف غير صالح");
const name = z.string().trim().min(2, "الاسم مطلوب");
const num = (msg: string) => z.string().trim().regex(/^\d+(\.\d+)?$/, msg);

export const contactSchema = z.object({
  name, phone,
  message: z.string().trim().min(5, "اكتب رسالتك (5 أحرف على الأقل)"),
});

export const carInquirySchema = z.object({
  name, phone,
  intent: z.enum(["car", "rental"]),
  message: z.string().trim().optional(),
});

export const rentSchema = z.object({
  name, phone,
  carId: z.string().min(1, "اختر السيارة"),
  pickup: z.string().min(1, "تاريخ الاستلام مطلوب"),
  returnDate: z.string().min(1, "تاريخ الإرجاع مطلوب"),
  notes: z.string().trim().optional(),
}).refine((v) => new Date(v.returnDate) > new Date(v.pickup), {
  message: "تاريخ الإرجاع يجب أن يكون بعد الاستلام", path: ["returnDate"],
});

export const sellSchema = z.object({
  name, phone,
  brand: z.string().trim().min(2, "الماركة مطلوبة"),
  model: z.string().trim().min(1, "الموديل مطلوب"),
  year: z.string().regex(/^(19|20)\d{2}$/, "سنة غير صالحة"),
  mileage: num("أدخل رقمًا"),
  price: num("أدخل رقمًا"),
  transmission: z.enum(["automatic", "manual"]),
  fuel: z.enum(["petrol", "diesel", "hybrid", "electric"]),
  description: z.string().trim().min(10, "أضف وصفًا (10 أحرف على الأقل)"),
});

export const checkoutSchema = z.object({
  name, phone,
  city: z.string().trim().min(2, "المدينة مطلوبة"),
  notes: z.string().trim().optional(),
});

export const carAdminSchema = z.object({
  brand: z.string().trim().min(1, "الماركة مطلوبة"),
  model: z.string().trim().min(1, "الموديل مطلوب"),
  slug: z.string().trim().regex(/^[a-z0-9\u0600-\u06FF-]+$/, "الرابط: حروف إنجليزية صغيرة وأرقام وشرطات"),
  year: z.number().int().min(1900).max(2100),
  price: z.number().min(0),
  mileage: z.number().min(0),
  images: z.array(z.string().url("رابط صورة غير صالح")).min(1, "أضف صورة واحدة على الأقل"),
});

export const partAdminSchema = z.object({
  name: z.string().trim().min(2, "الاسم مطلوب"),
  brand: z.string().trim().min(1, "الماركة مطلوبة"),
  slug: z.string().trim().regex(/^[a-z0-9\u0600-\u06FF-]+$/, "رابط غير صالح"),
  partNumber: z.string().trim().min(1, "رقم القطعة مطلوب"),
  price: z.number().min(0),
  stock: z.number().int().min(0),
  image: z.string().url("رابط صورة غير صالح"),
});

/** Flatten zod issues into { field: message } for inline display. */
export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of err.issues) { const k = String(i.path[0] ?? "form"); if (!out[k]) out[k] = i.message; }
  return out;
}
