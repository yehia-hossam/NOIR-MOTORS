"use client";

import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { CAR_CATEGORY_LABEL, FUEL_LABEL, PART_CATEGORY_LABEL, TRANSMISSION_LABEL } from "@/lib/constants";
import { carAdminSchema, fieldErrors, partAdminSchema } from "@/lib/schemas";
import { useStore } from "@/lib/store";
import type { Car, CarCategory, Fuel, Part, PartCategory, Transmission } from "@/lib/types";
import { cn, formatPrice, slugify, uid } from "@/lib/utils";
import { Field, SafeImage } from "../ui";

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={title}>
      <div className="my-8 w-full max-w-3xl bg-ivory p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between"><h2 className="text-xl font-medium">{title}</h2><button onClick={onClose} aria-label="إغلاق"><X size={22} /></button></div>
        {children}
      </div>
    </div>
  );
}

const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

/* ------------------------------ Cars ------------------------------ */
interface CarDraft {
  brand: string; model: string; slug: string; year: string; price: string; category: CarCategory; mileage: string;
  transmission: Transmission; fuel: Fuel; condition: "new" | "used"; engine: string; ext: string; int: string;
  description: string; specs: string; features: string; images: string; featured: boolean; available: boolean;
  forSale: boolean; forRent: boolean; rentDaily: string; rentWeekly: string; rentMonthly: string; location: string;
}
const toDraft = (c?: Car): CarDraft => ({
  brand: c?.brand ?? "", model: c?.model ?? "", slug: c?.slug ?? "", year: String(c?.year ?? new Date().getFullYear()), price: String(c?.price ?? ""),
  category: c?.category ?? "luxury", mileage: String(c?.mileage ?? 0), transmission: c?.transmission ?? "automatic", fuel: c?.fuel ?? "petrol",
  condition: c?.condition ?? "used", engine: c?.engine ?? "", ext: c?.exteriorColor ?? "", int: c?.interiorColor ?? "", description: c?.description ?? "",
  specs: (c?.specs ?? []).map((s) => `${s.label}: ${s.value}`).join("\n"), features: (c?.features ?? []).join("\n"), images: (c?.images ?? []).join("\n"),
  featured: c?.featured ?? false, available: c?.available ?? true, forSale: c?.forSale ?? true, forRent: c?.forRent ?? false,
  rentDaily: String(c?.rentDaily ?? 0), rentWeekly: String(c?.rentWeekly ?? 0), rentMonthly: String(c?.rentMonthly ?? 0), location: c?.location ?? "",
});

function CarForm({ car, onClose }: { car?: Car; onClose: () => void }) {
  const { cars, saveCar } = useStore();
  const [d, setD] = useState<CarDraft>(toDraft(car));
  const [errs, setErrs] = useState<Record<string, string>>({});
  const up = <K extends keyof CarDraft>(k: K, v: CarDraft[K]) => setD((p) => ({ ...p, [k]: v }));
  const txt = (k: keyof CarDraft, label: string, extra?: string) => (
    <Field label={label} error={errs[k]} className={extra}><input className="input" value={String(d[k])} onChange={(e) => up(k, e.target.value as never)} /></Field>
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = d.slug.trim() || slugify(`${d.brand} ${d.model} ${d.year}`);
    const parsed = carAdminSchema.safeParse({ brand: d.brand, model: d.model, slug, year: Number(d.year), price: Number(d.price || 0), mileage: Number(d.mileage || 0), images: lines(d.images) });
    const e2: Record<string, string> = parsed.success ? {} : fieldErrors(parsed.error);
    if (cars.some((c) => c.slug === slug && c.id !== car?.id)) e2.slug = "هذا الرابط مستخدم";
    if (!d.forSale && !d.forRent) e2.forSale = "فعّل البيع أو التأجير";
    setErrs(e2);
    if (Object.keys(e2).length) return;
    const specs = lines(d.specs).map((l) => { const i = l.indexOf(":"); return i > 0 ? { label: l.slice(0, i).trim(), value: l.slice(i + 1).trim() } : { label: l, value: "" }; });
    await saveCar({
      id: car?.id ?? uid("car"), slug, brand: d.brand.trim(), model: d.model.trim(), year: Number(d.year), price: Number(d.price || 0), category: d.category,
      mileage: Number(d.mileage || 0), transmission: d.transmission, fuel: d.fuel, condition: d.condition, engine: d.engine, exteriorColor: d.ext, interiorColor: d.int,
      description: d.description, specs, features: lines(d.features), images: lines(d.images), featured: d.featured, available: d.available,
      forSale: d.forSale, forRent: d.forRent, rentDaily: Number(d.rentDaily || 0), rentWeekly: Number(d.rentWeekly || 0), rentMonthly: Number(d.rentMonthly || 0),
      location: d.location, popularity: car?.popularity ?? 50, createdAt: car?.createdAt ?? new Date().toISOString(),
    });
    onClose();
  };

  const sel = (k: keyof CarDraft, label: string, opts: Record<string, string>) => (
    <Field label={label}><select className="input" value={String(d[k])} onChange={(e) => up(k, e.target.value as never)}>{Object.entries(opts).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
  );
  const chk = (k: "featured" | "available" | "forSale" | "forRent", label: string) => (
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={d[k]} onChange={(e) => up(k, e.target.checked)} /> {label}</label>
  );

  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2" noValidate>
      {txt("brand", "الماركة")}{txt("model", "الموديل")}
      {txt("slug", "الرابط (slug) — يُولَّد تلقائيًا إن تُرك فارغًا")}{txt("year", "السنة")}
      {txt("price", "السعر")}{txt("mileage", "المسافة (كم)")}
      {sel("category", "الفئة", CAR_CATEGORY_LABEL)}{sel("transmission", "ناقل الحركة", TRANSMISSION_LABEL)}
      {sel("fuel", "الوقود", FUEL_LABEL)}{sel("condition", "الحالة", { new: "جديدة", used: "مستعملة" })}
      {txt("engine", "المحرك")}{txt("location", "الموقع")}
      {txt("ext", "اللون الخارجي")}{txt("int", "لون المقصورة")}
      <Field label="الوصف" className="md:col-span-2"><textarea rows={3} className="input" value={d.description} onChange={(e) => up("description", e.target.value)} /></Field>
      <Field label="المواصفات (سطر لكل مواصفة: الاسم: القيمة)"><textarea rows={5} className="input" value={d.specs} onChange={(e) => up("specs", e.target.value)} /></Field>
      <Field label="المميزات (سطر لكل ميزة)"><textarea rows={5} className="input" value={d.features} onChange={(e) => up("features", e.target.value)} /></Field>
      <Field label="روابط الصور (رابط في كل سطر)" error={errs.images} className="md:col-span-2"><textarea dir="ltr" rows={4} className="input" value={d.images} onChange={(e) => up("images", e.target.value)} /></Field>
      <div className="flex flex-wrap gap-5 md:col-span-2">{chk("featured", "مميزة")}{chk("available", "متاحة")}{chk("forSale", "للبيع")}{chk("forRent", "للإيجار")}</div>
      {errs.forSale && <p role="alert" className="text-xs text-red-600 md:col-span-2">{errs.forSale}</p>}
      {d.forRent && <div className="grid gap-4 sm:grid-cols-3 md:col-span-2">{txt("rentDaily", "إيجار يومي")}{txt("rentWeekly", "إيجار أسبوعي")}{txt("rentMonthly", "إيجار شهري")}</div>}
      <div className="flex gap-3 md:col-span-2"><button className="btn-dark">حفظ</button><button type="button" className="btn-ghost" onClick={onClose}>إلغاء</button></div>
    </form>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return <button onClick={onClick} aria-pressed={on} className={cn("px-2.5 py-1 text-xs transition", on ? "bg-champagne text-noir" : "bg-noir/10 text-muted hover:bg-noir/20")}>{label}</button>;
}

export function CarsPanel() {
  const { cars, saveCar, deleteCar, settings } = useStore();
  const [editing, setEditing] = useState<Car | "new" | null>(null);
  const [q, setQ] = useState("");
  const list = cars.filter((c) => `${c.brand} ${c.model}`.toLowerCase().includes(q.toLowerCase()));
  const patch = (c: Car, p: Partial<Car>) => saveCar({ ...c, ...p });
  const remove = (c: Car) => { if (window.confirm(`حذف ${c.brand} ${c.model}؟`)) void deleteCar(c.id); };

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-3"><input className="input max-w-xs" placeholder="بحث..." aria-label="بحث" value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn-dark" onClick={() => setEditing("new")}><Plus size={16} /> إضافة سيارة</button></div>
      <div className="hidden overflow-x-auto bg-white md:block">
        <table className="w-full text-sm">
          <thead className="bg-sand text-xs text-muted"><tr>{["", "السيارة", "السعر", "متاحة", "مميزة", "بيع", "إيجار", ""].map((h, i) => <th key={i} className="p-3 text-start font-medium">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-noir/5">
            {list.map((c) => (
              <tr key={c.id}>
                <td className="p-3"><SafeImage src={c.images[0]} alt="" className="h-12 w-16 object-cover" /></td>
                <td className="p-3"><p className="font-medium">{c.brand} {c.model}</p><p className="text-xs text-muted">{c.year} · {CAR_CATEGORY_LABEL[c.category]}</p></td>
                <td className="p-3">{formatPrice(c.price, settings.currency)}</td>
                <td className="p-3"><Toggle on={c.available} label={c.available ? "متاحة" : "غير متاحة"} onClick={() => patch(c, { available: !c.available })} /></td>
                <td className="p-3"><Toggle on={c.featured} label="★" onClick={() => patch(c, { featured: !c.featured })} /></td>
                <td className="p-3"><Toggle on={c.forSale} label="بيع" onClick={() => patch(c, { forSale: !c.forSale })} /></td>
                <td className="p-3"><Toggle on={c.forRent} label="إيجار" onClick={() => patch(c, { forRent: !c.forRent })} /></td>
                <td className="p-3 text-end"><button aria-label="تعديل" className="p-2 hover:text-champagne" onClick={() => setEditing(c)}><Pencil size={16} /></button><button aria-label="حذف" className="p-2 hover:text-red-600" onClick={() => remove(c)}><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-3 md:hidden">
        {list.map((c) => (
          <div key={c.id} className="bg-white p-4">
            <div className="flex gap-3"><SafeImage src={c.images[0]} alt="" className="h-16 w-20 object-cover" /><div><p className="font-medium">{c.brand} {c.model}</p><p className="text-xs text-muted">{c.year} · {formatPrice(c.price, settings.currency)}</p></div></div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Toggle on={c.available} label={c.available ? "متاحة" : "غير متاحة"} onClick={() => patch(c, { available: !c.available })} />
              <Toggle on={c.featured} label="★ مميزة" onClick={() => patch(c, { featured: !c.featured })} />
              <Toggle on={c.forSale} label="بيع" onClick={() => patch(c, { forSale: !c.forSale })} />
              <Toggle on={c.forRent} label="إيجار" onClick={() => patch(c, { forRent: !c.forRent })} />
              <span className="ms-auto"><button aria-label="تعديل" className="p-2" onClick={() => setEditing(c)}><Pencil size={16} /></button><button aria-label="حذف" className="p-2" onClick={() => remove(c)}><Trash2 size={16} /></button></span>
            </div>
          </div>
        ))}
      </div>
      {editing && <Modal title={editing === "new" ? "إضافة سيارة" : "تعديل سيارة"} onClose={() => setEditing(null)}><CarForm car={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} /></Modal>}
    </div>
  );
}

/* ------------------------------ Parts ------------------------------ */
function PartForm({ part, onClose }: { part?: Part; onClose: () => void }) {
  const { parts, savePart } = useStore();
  const [d, setD] = useState({
    name: part?.name ?? "", brand: part?.brand ?? "", slug: part?.slug ?? "", partNumber: part?.partNumber ?? "", price: String(part?.price ?? ""),
    stock: String(part?.stock ?? 0), category: (part?.category ?? "engine") as PartCategory, compat: (part?.compatibility ?? []).join("\n"),
    description: part?.description ?? "", image: part?.image ?? "",
  });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const up = (k: keyof typeof d, v: string) => setD((p) => ({ ...p, [k]: v }));
  const txt = (k: keyof typeof d, label: string, cls?: string) => <Field label={label} error={errs[k]} className={cls}><input className="input" value={d[k]} onChange={(e) => up(k, e.target.value)} /></Field>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = d.slug.trim() || slugify(d.partNumber || d.name);
    const parsed = partAdminSchema.safeParse({ name: d.name, brand: d.brand, slug, partNumber: d.partNumber, price: Number(d.price || 0), stock: Number(d.stock || 0), image: d.image.trim() });
    const e2: Record<string, string> = parsed.success ? {} : fieldErrors(parsed.error);
    if (parts.some((p) => p.slug === slug && p.id !== part?.id)) e2.slug = "هذا الرابط مستخدم";
    setErrs(e2);
    if (Object.keys(e2).length) return;
    await savePart({
      id: part?.id ?? uid("part"), slug, name: d.name.trim(), brand: d.brand.trim(), partNumber: d.partNumber.trim(), price: Number(d.price || 0), category: d.category,
      compatibility: lines(d.compat), stock: Number(d.stock || 0), description: d.description, image: d.image.trim(), popularity: part?.popularity ?? 50, createdAt: part?.createdAt ?? new Date().toISOString(),
    });
    onClose();
  };
  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2" noValidate>
      {txt("name", "اسم القطعة", "md:col-span-2")}{txt("brand", "الماركة")}{txt("partNumber", "رقم القطعة")}
      {txt("slug", "الرابط (اختياري)")}
      <Field label="الفئة"><select className="input" value={d.category} onChange={(e) => up("category", e.target.value)}>{Object.entries(PART_CATEGORY_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
      {txt("price", "السعر")}{txt("stock", "المخزون")}
      {txt("image", "رابط الصورة", "md:col-span-2")}
      <Field label="التوافق (سطر لكل سيارة)"><textarea rows={3} className="input" value={d.compat} onChange={(e) => up("compat", e.target.value)} /></Field>
      <Field label="الوصف"><textarea rows={3} className="input" value={d.description} onChange={(e) => up("description", e.target.value)} /></Field>
      <div className="flex gap-3 md:col-span-2"><button className="btn-dark">حفظ</button><button type="button" className="btn-ghost" onClick={onClose}>إلغاء</button></div>
    </form>
  );
}

export function PartsPanel() {
  const { parts, deletePart, savePart, settings } = useStore();
  const [editing, setEditing] = useState<Part | "new" | null>(null);
  const [q, setQ] = useState("");
  const list = parts.filter((p) => `${p.name} ${p.partNumber}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-3"><input className="input max-w-xs" placeholder="بحث..." aria-label="بحث" value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn-dark" onClick={() => setEditing("new")}><Plus size={16} /> إضافة قطعة</button></div>
      <div className="grid gap-3 md:hidden">
        {list.map((p) => (
          <div key={p.id} className="flex items-center gap-3 bg-white p-3">
            <SafeImage src={p.image} alt="" className="h-14 w-14 object-cover" />
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{p.name}</p><p className="text-xs text-muted">{formatPrice(p.price, settings.currency)} · مخزون {p.stock}</p></div>
            <button aria-label="تعديل" className="p-2" onClick={() => setEditing(p)}><Pencil size={16} /></button>
            <button aria-label="حذف" className="p-2" onClick={() => window.confirm(`حذف ${p.name}؟`) && void deletePart(p.id)}><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
      <div className="hidden overflow-x-auto bg-white md:block">
        <table className="w-full text-sm">
          <thead className="bg-sand text-xs text-muted"><tr>{["", "القطعة", "الفئة", "السعر", "المخزون", ""].map((h, i) => <th key={i} className="p-3 text-start font-medium">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-noir/5">
            {list.map((p) => (
              <tr key={p.id}>
                <td className="p-3"><SafeImage src={p.image} alt="" className="h-12 w-12 object-cover" /></td>
                <td className="p-3"><p className="font-medium">{p.name}</p><p dir="ltr" className="text-start text-xs text-muted">{p.brand} · {p.partNumber}</p></td>
                <td className="p-3">{PART_CATEGORY_LABEL[p.category]}</td>
                <td className="p-3">{formatPrice(p.price, settings.currency)}</td>
                <td className="p-3"><input aria-label="المخزون" className="input !w-20 !py-1.5" inputMode="numeric" value={p.stock} onChange={(e) => void savePart({ ...p, stock: Number(e.target.value.replace(/\D/g, "") || 0) })} /></td>
                <td className="p-3 text-end"><button aria-label="تعديل" className="p-2 hover:text-champagne" onClick={() => setEditing(p)}><Pencil size={16} /></button><button aria-label="حذف" className="p-2 hover:text-red-600" onClick={() => window.confirm(`حذف ${p.name}؟`) && void deletePart(p.id)}><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && <Modal title={editing === "new" ? "إضافة قطعة" : "تعديل قطعة"} onClose={() => setEditing(null)}><PartForm part={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} /></Modal>}
    </div>
  );
}
