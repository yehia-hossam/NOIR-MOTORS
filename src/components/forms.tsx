"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/constants";
import { carInquirySchema, checkoutSchema, contactSchema, rentSchema, sellSchema } from "@/lib/schemas";
import { useStore } from "@/lib/store";
import type { Car } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { Field, SuccessNote } from "./ui";

/** Rental price estimate: months -> weeks -> days using the car's tiered rates. */
export function estimateRental(car: Car, pickup: string, ret: string): number | null {
  const days = Math.ceil((new Date(ret).getTime() - new Date(pickup).getTime()) / 86400000);
  if (!Number.isFinite(days) || days <= 0) return null;
  const months = Math.floor(days / 30), weeks = Math.floor((days % 30) / 7), rest = (days % 30) % 7;
  return months * car.rentMonthly + weeks * car.rentWeekly + rest * car.rentDaily;
}

export function ContactForm() {
  const { addInquiry, settings } = useStore();
  const [done, setDone] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<z.infer<typeof contactSchema>>({ resolver: zodResolver(contactSchema) });
  const onSubmit = handleSubmit(async (v) => {
    await addInquiry({ type: "contact", name: v.name, phone: v.phone, subject: "تواصل عام", message: v.message });
    reset(); setDone(true);
  });
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Field label="الاسم" error={errors.name?.message}><input className="input" autoComplete="name" {...register("name")} /></Field>
      <Field label="الهاتف" error={errors.phone?.message}><input className="input" dir="ltr" inputMode="tel" autoComplete="tel" {...register("phone")} /></Field>
      <Field label="الرسالة" error={errors.message?.message}><textarea rows={5} className="input" {...register("message")} /></Field>
      <div className="flex flex-wrap gap-3">
        <button disabled={isSubmitting} className="btn-dark">إرسال الرسالة</button>
        <a className="btn-ghost" target="_blank" rel="noopener noreferrer" href={whatsappUrl(settings.whatsappNumber, generalMessage())}><MessageCircle size={16} /> واتساب</a>
      </div>
      {done && <SuccessNote>تم استلام رسالتك (حفظ تجريبي محلي). سنتواصل معك قريبًا.</SuccessNote>}
    </form>
  );
}

export function CarInquiryForm({ car }: { car: Car }) {
  const { addInquiry } = useStore();
  const [done, setDone] = useState(false);
  const both = car.forSale && car.forRent;
  const { register, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof carInquirySchema>>({
    resolver: zodResolver(carInquirySchema), defaultValues: { intent: car.forSale ? "car" : "rental" },
  });
  const onSubmit = handleSubmit(async (v) => {
    await addInquiry({
      type: v.intent, name: v.name, phone: v.phone, subject: `${car.brand} ${car.model} ${car.year}`,
      message: v.message ?? "", payload: { carSlug: car.slug },
    });
    reset({ intent: v.intent }); setDone(true);
  });
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {both && <Field label="نوع الطلب"><select className="input" {...register("intent")}><option value="car">شراء</option><option value="rental">استئجار</option></select></Field>}
      {!both && <input type="hidden" {...register("intent")} />}
      <Field label="الاسم" error={errors.name?.message}><input className="input" autoComplete="name" {...register("name")} /></Field>
      <Field label="الهاتف" error={errors.phone?.message}><input className="input" dir="ltr" inputMode="tel" autoComplete="tel" {...register("phone")} /></Field>
      <Field label="رسالتك (اختياري)"><textarea rows={3} className="input" {...register("message")} /></Field>
      <button className="btn-dark w-full">إرسال الاستفسار</button>
      {done && <SuccessNote>تم إرسال استفسارك بنجاح (حفظ تجريبي محلي).</SuccessNote>}
    </form>
  );
}

export function RentForm() {
  const { cars, addInquiry, settings } = useStore();
  const rentable = cars.filter((c) => c.forRent && c.available);
  const [done, setDone] = useState(false);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<z.infer<typeof rentSchema>>({ resolver: zodResolver(rentSchema) });
  const [carId, pickup, ret] = watch(["carId", "pickup", "returnDate"]);
  const car = rentable.find((c) => c.id === carId);
  const est = car && pickup && ret ? estimateRental(car, pickup, ret) : null;
  const onSubmit = handleSubmit(async (v) => {
    const c = rentable.find((x) => x.id === v.carId);
    await addInquiry({
      type: "rental", name: v.name, phone: v.phone, subject: c ? `${c.brand} ${c.model} ${c.year}` : "تأجير", message: v.notes ?? "",
      payload: { pickup: v.pickup, returnDate: v.returnDate, vehicle: c ? `${c.brand} ${c.model} ${c.year}` : "", ...(est ? { estimate: String(est) } : {}) },
    });
    reset(); setDone(true);
  });
  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
      <Field label="الاسم" error={errors.name?.message}><input className="input" autoComplete="name" {...register("name")} /></Field>
      <Field label="الهاتف" error={errors.phone?.message}><input className="input" dir="ltr" inputMode="tel" {...register("phone")} /></Field>
      <Field label="السيارة" error={errors.carId?.message} className="md:col-span-2">
        <select className="input" {...register("carId")}><option value="">اختر السيارة</option>{rentable.map((c) => <option key={c.id} value={c.id}>{c.brand} {c.model} {c.year}</option>)}</select>
      </Field>
      <Field label="تاريخ الاستلام" error={errors.pickup?.message}><input type="date" className="input" {...register("pickup")} /></Field>
      <Field label="تاريخ الإرجاع" error={errors.returnDate?.message}><input type="date" className="input" {...register("returnDate")} /></Field>
      <Field label="ملاحظات" className="md:col-span-2"><textarea rows={3} className="input" {...register("notes")} /></Field>
      {est !== null && <p className="md:col-span-2 text-sm">التكلفة التقديرية: <strong className="text-champagne">{formatPrice(est, settings.currency)}</strong></p>}
      <div className="md:col-span-2"><button className="btn-dark">إرسال طلب التأجير</button></div>
      {done && <div className="md:col-span-2"><SuccessNote>تم حفظ طلب التأجير (تجريبي محلي). سنؤكد التفاصيل معك قريبًا.</SuccessNote></div>}
    </form>
  );
}

export function SellForm() {
  const { addInquiry } = useStore();
  const [done, setDone] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof sellSchema>>({
    resolver: zodResolver(sellSchema), defaultValues: { transmission: "automatic", fuel: "petrol" },
  });
  const onSubmit = handleSubmit(async (v) => {
    await addInquiry({
      type: "sell", name: v.name, phone: v.phone, subject: `${v.brand} ${v.model} ${v.year}`, message: v.description,
      payload: { brand: v.brand, model: v.model, year: v.year, mileage: v.mileage, price: v.price, transmission: v.transmission, fuel: v.fuel, images: files.join(", ") },
    });
    reset(); setFiles([]); setDone(true);
  });
  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
      <Field label="الاسم" error={errors.name?.message}><input className="input" {...register("name")} /></Field>
      <Field label="الهاتف" error={errors.phone?.message}><input className="input" dir="ltr" inputMode="tel" {...register("phone")} /></Field>
      <Field label="الماركة" error={errors.brand?.message}><input className="input" {...register("brand")} /></Field>
      <Field label="الموديل" error={errors.model?.message}><input className="input" {...register("model")} /></Field>
      <Field label="سنة الصنع" error={errors.year?.message}><input className="input" inputMode="numeric" {...register("year")} /></Field>
      <Field label="المسافة (كم)" error={errors.mileage?.message}><input className="input" inputMode="numeric" {...register("mileage")} /></Field>
      <Field label="السعر المطلوب" error={errors.price?.message}><input className="input" inputMode="numeric" {...register("price")} /></Field>
      <Field label="ناقل الحركة"><select className="input" {...register("transmission")}>{Object.entries(TRANSMISSION_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
      <Field label="الوقود"><select className="input" {...register("fuel")}>{Object.entries(FUEL_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
      <Field label="الصور (للعرض فقط — لا يتم رفعها)">
        <input type="file" accept="image/*" multiple className="input" onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))} />
      </Field>
      <Field label="الوصف" error={errors.description?.message} className="md:col-span-2"><textarea rows={4} className="input" {...register("description")} /></Field>
      <div className="md:col-span-2"><button className="btn-dark">إرسال الطلب</button></div>
      {done && <div className="md:col-span-2"><SuccessNote>تم استلام طلبك (حفظ تجريبي محلي، أسماء الصور فقط). سنتواصل لتقييم سيارتك.</SuccessNote></div>}
    </form>
  );
}

export function CheckoutForm({ onDone }: { onDone: () => void }) {
  const { addInquiry, cart, parts, cartTotal, clearCart, settings } = useStore();
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof checkoutSchema>>({ resolver: zodResolver(checkoutSchema) });
  const onSubmit = handleSubmit(async (v) => {
    const items = cart.flatMap((l) => { const p = parts.find((x) => x.id === l.partId); return p ? [`${p.name} x${l.qty}`] : []; });
    await addInquiry({
      type: "order", name: v.name, phone: v.phone, subject: `طلب قطع غيار (${items.length} عنصر)`, message: v.notes ?? "",
      payload: { items: items.join("; "), total: formatPrice(cartTotal, settings.currency), city: v.city },
    });
    clearCart(); onDone();
  });
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Field label="الاسم" error={errors.name?.message}><input className="input" {...register("name")} /></Field>
      <Field label="الهاتف" error={errors.phone?.message}><input className="input" dir="ltr" inputMode="tel" {...register("phone")} /></Field>
      <Field label="المدينة" error={errors.city?.message}><input className="input" {...register("city")} /></Field>
      <Field label="ملاحظات"><textarea rows={3} className="input" {...register("notes")} /></Field>
      <button className="btn-dark w-full" disabled={cart.length === 0}>إرسال طلب الاستفسار</button>
    </form>
  );
}
