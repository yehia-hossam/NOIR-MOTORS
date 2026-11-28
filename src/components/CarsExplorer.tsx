"use client";

import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { CAR_CATEGORY_LABEL, CONDITION_LABEL, FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import type { Car } from "@/lib/types";
import { cn } from "@/lib/utils";
import CarCard from "./CarCard";

type Sort = "newest" | "low" | "high" | "popular";
const PAGE = 9;

interface Filters {
  q: string; brand: string; model: string; category: string; transmission: string; fuel: string; condition: string;
  type: string; availability: string; minPrice: string; maxPrice: string; minYear: string; maxMileage: string;
}
const EMPTY: Filters = { q: "", brand: "", model: "", category: "", transmission: "", fuel: "", condition: "", type: "", availability: "", minPrice: "", maxPrice: "", minYear: "", maxMileage: "" };

type SetFn = (k: keyof Filters, v: string) => void;

function Select({ f, set, k, label, opts }: { f: Filters; set: SetFn; k: keyof Filters; label: string; opts: Array<[string, string]> }) {
  return (
    <div><label className="label">{label}</label>
      <select className="input" value={f[k]} onChange={(e) => set(k, e.target.value)}>
        <option value="">الكل</option>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select></div>
  );
}
function Num({ f, set, k, label }: { f: Filters; set: SetFn; k: keyof Filters; label: string }) {
  return <div><label className="label">{label}</label><input className="input" inputMode="numeric" value={f[k]} onChange={(e) => set(k, e.target.value.replace(/\D/g, ""))} /></div>;
}

export default function CarsExplorer({ mode }: { mode: "all" | "rent" }) {
  const { cars } = useStore();
  const [f, setF] = useState<Filters>(EMPTY);
  const [sort, setSort] = useState<Sort>("newest");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shown, setShown] = useState(PAGE);
  const [panel, setPanel] = useState(false);

  const pool = useMemo(() => (mode === "rent" ? cars.filter((c) => c.forRent) : cars), [cars, mode]);
  const priceOf = (c: Car) => (mode === "rent" ? c.rentDaily : c.price);
  const set = (k: keyof Filters, v: string) => { setF((p) => ({ ...p, [k]: v, ...(k === "brand" ? { model: "" } : {}) })); setShown(PAGE); };

  const brands = useMemo(() => Array.from(new Set(pool.map((c) => c.brand))).sort(), [pool]);
  const models = useMemo(() => Array.from(new Set(pool.filter((c) => !f.brand || c.brand === f.brand).map((c) => c.model))).sort(), [pool, f.brand]);

  const list = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const num = (s: string) => (s === "" ? null : Number(s));
    const [minP, maxP, minY, maxM] = [num(f.minPrice), num(f.maxPrice), num(f.minYear), num(f.maxMileage)];
    const out = pool.filter((c) =>
      (!q || `${c.brand} ${c.model} ${c.year} ${c.engine}`.toLowerCase().includes(q)) &&
      (!f.brand || c.brand === f.brand) && (!f.model || c.model === f.model) &&
      (!f.category || c.category === f.category) && (!f.transmission || c.transmission === f.transmission) &&
      (!f.fuel || c.fuel === f.fuel) && (!f.condition || c.condition === f.condition) &&
      (f.type !== "sale" || c.forSale) && (f.type !== "rent" || c.forRent) &&
      (f.availability !== "available" || c.available) &&
      (minP === null || priceOf(c) >= minP) && (maxP === null || priceOf(c) <= maxP) &&
      (minY === null || c.year >= minY) && (maxM === null || c.mileage <= maxM));
    const cmp: Record<Sort, (a: Car, b: Car) => number> = {
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt), low: (a, b) => priceOf(a) - priceOf(b),
      high: (a, b) => priceOf(b) - priceOf(a), popular: (a, b) => b.popularity - a.popularity,
    };
    return out.sort(cmp[sort]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, f, sort, mode]);

  return (
    <div className="container-x py-12">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input className="input max-w-sm flex-1" placeholder="ابحث بالماركة أو الموديل..." aria-label="بحث" value={f.q} onChange={(e) => set("q", e.target.value)} />
        <select className="input w-auto" aria-label="الترتيب" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="newest">الأحدث</option><option value="low">الأقل سعرًا</option><option value="high">الأعلى سعرًا</option><option value="popular">الأكثر رواجًا</option>
        </select>
        <div className="flex border border-noir/15 bg-white">
          {(["grid", "list"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} aria-label={v === "grid" ? "شبكة" : "قائمة"} aria-pressed={view === v} className={cn("p-3", view === v && "bg-noir text-white")}>{v === "grid" ? <LayoutGrid size={16} /> : <List size={16} />}</button>
          ))}
        </div>
        <button className="btn-dark lg:hidden" onClick={() => setPanel((p) => !p)}><SlidersHorizontal size={16} /> الفلاتر</button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
        <aside className={cn("space-y-4 bg-white p-5 lg:block", panel ? "block" : "hidden")} aria-label="الفلاتر">
          <Select f={f} set={set} k="brand" label="الماركة" opts={brands.map((b): [string, string] => [b, b])} />
          <Select f={f} set={set} k="model" label="الموديل" opts={models.map((m): [string, string] => [m, m])} />
          <Select f={f} set={set} k="category" label="الفئة" opts={Object.entries(CAR_CATEGORY_LABEL)} />
          <div className="grid grid-cols-2 gap-3"><Num f={f} set={set} k="minPrice" label={mode === "rent" ? "أقل سعر يومي" : "أقل سعر"} /><Num f={f} set={set} k="maxPrice" label="أعلى سعر" /></div>
          <div className="grid grid-cols-2 gap-3"><Num f={f} set={set} k="minYear" label="من سنة" /><Num f={f} set={set} k="maxMileage" label="أقصى مسافة" /></div>
          <Select f={f} set={set} k="transmission" label="ناقل الحركة" opts={Object.entries(TRANSMISSION_LABEL)} />
          <Select f={f} set={set} k="fuel" label="الوقود" opts={Object.entries(FUEL_LABEL)} />
          <Select f={f} set={set} k="condition" label="الحالة" opts={Object.entries(CONDITION_LABEL)} />
          {mode === "all" && <Select f={f} set={set} k="type" label="النوع" opts={[["sale", "للبيع"], ["rent", "للإيجار"]]} />}
          <Select f={f} set={set} k="availability" label="التوفر" opts={[["available", "متاح فقط"]]} />
          <button className="btn-ghost w-full" onClick={() => { setF(EMPTY); setShown(PAGE); }}>إعادة ضبط</button>
        </aside>

        <div>
          <p className="mb-4 text-sm text-muted" aria-live="polite">{list.length} سيارة</p>
          {list.length === 0 ? (
            <p className="bg-white p-12 text-center text-muted">لا توجد نتائج مطابقة. جرّب تعديل الفلاتر.</p>
          ) : (
            <div className={cn("grid gap-6", view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
              {list.slice(0, shown).map((c) => <CarCard key={c.id} car={c} view={view} rentMode={mode === "rent"} />)}
            </div>
          )}
          {shown < list.length && <div className="mt-10 text-center"><button className="btn-dark" onClick={() => setShown((s) => s + PAGE)}>عرض المزيد</button></div>}
        </div>
      </div>
    </div>
  );
}
