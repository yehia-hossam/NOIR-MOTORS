"use client";

import { useMemo, useState } from "react";
import { PART_CATEGORY_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import type { Part } from "@/lib/types";
import { cn } from "@/lib/utils";
import PartCard from "./PartCard";

type Sort = "newest" | "low" | "high" | "popular";

export default function PartsExplorer() {
  const { parts } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [brand, setBrand] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [stockOnly, setStockOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("popular");

  const brands = useMemo(() => Array.from(new Set(parts.map((p) => p.brand))).sort(), [parts]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const cmp: Record<Sort, (a: Part, b: Part) => number> = {
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt), low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price, popular: (a, b) => b.popularity - a.popularity,
    };
    return parts
      .filter((p) => (!s || `${p.name} ${p.brand} ${p.partNumber} ${p.compatibility.join(" ")}`.toLowerCase().includes(s)) &&
        (!cat || p.category === cat) && (!brand || p.brand === brand) && (!maxPrice || p.price <= Number(maxPrice)) && (!stockOnly || p.stock > 0))
      .sort(cmp[sort]);
  }, [parts, q, cat, brand, maxPrice, stockOnly, sort]);

  return (
    <div className="container-x py-12">
      <div className="mb-6 flex flex-wrap gap-3">
        <input className="input max-w-sm flex-1" placeholder="ابحث بالاسم أو رقم القطعة أو السيارة..." aria-label="بحث" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input w-auto" aria-label="الماركة" value={brand} onChange={(e) => setBrand(e.target.value)}><option value="">كل الماركات</option>{brands.map((b) => <option key={b}>{b}</option>)}</select>
        <input className="input w-36" inputMode="numeric" placeholder="أعلى سعر" aria-label="أعلى سعر" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ""))} />
        <select className="input w-auto" aria-label="الترتيب" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="popular">الأكثر رواجًا</option><option value="newest">الأحدث</option><option value="low">الأقل سعرًا</option><option value="high">الأعلى سعرًا</option>
        </select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={stockOnly} onChange={(e) => setStockOnly(e.target.checked)} /> المتوفر فقط</label>
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {[["", "الكل"], ...Object.entries(PART_CATEGORY_LABEL)].map(([v, l]) => (
          <button key={v} onClick={() => setCat(v)} aria-pressed={cat === v} className={cn("border px-4 py-2 text-sm transition", cat === v ? "border-noir bg-noir text-white" : "border-noir/15 bg-white hover:border-champagne")}>{l}</button>
        ))}
      </div>
      <p className="mb-4 text-sm text-muted" aria-live="polite">{list.length} قطعة</p>
      {list.length === 0 ? <p className="bg-white p-12 text-center text-muted">لا توجد قطع مطابقة.</p> : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-4">{list.map((p) => <PartCard key={p.id} part={p} />)}</div>
      )}
    </div>
  );
}
