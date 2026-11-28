"use client";

import { MessageCircle, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PART_CATEGORY_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { partMessage, whatsappUrl } from "@/lib/whatsapp";
import PartCard from "./PartCard";
import { SafeImage } from "./ui";

export default function PartDetail({ slug }: { slug: string }) {
  const { parts, addToCart, settings, ready } = useStore();
  const [qty, setQty] = useState(1);
  const part = parts.find((p) => p.slug === slug);
  if (!part) {
    return (
      <div className="container-x py-32 text-center">
        <p className="text-muted">{ready ? "لم يتم العثور على هذه القطعة." : "جارٍ التحميل..."}</p>
        <Link href="/parts" className="btn-dark mt-6">العودة لقطع الغيار</Link>
      </div>
    );
  }
  const inStock = part.stock > 0;
  const related = parts.filter((p) => p.id !== part.id && p.category === part.category).slice(0, 4);
  return (
    <div className="container-x py-10 md:py-14">
      <nav aria-label="مسار التنقل" className="mb-6 text-xs text-muted"><Link href="/parts" className="hover:text-champagne">قطع الغيار</Link> / {part.name}</nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <SafeImage src={part.image} alt={part.name} eager className="aspect-square w-full object-cover" />
        <div>
          <p className="text-sm text-muted">{part.brand} · {PART_CATEGORY_LABEL[part.category]}</p>
          <h1 className="mt-2 text-3xl font-light">{part.name}</h1>
          <p dir="ltr" className="mt-2 text-start text-sm text-muted">Part No. {part.partNumber}</p>
          <p className="mt-5 text-3xl text-champagne">{formatPrice(part.price, settings.currency)}</p>
          <p className={`mt-3 text-sm ${inStock ? "text-green-700" : "text-red-700"}`}>{inStock ? `متوفر (${part.stock} قطعة)` : "نفد المخزون"}</p>
          <p className="mt-6 leading-8 text-muted">{part.description}</p>
          <h2 className="mb-2 mt-6 text-sm font-medium">التوافق</h2>
          <ul className="flex flex-wrap gap-2">{part.compatibility.map((c) => <li key={c} className="bg-white px-3 py-1.5 text-xs">{c}</li>)}</ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-noir/15 bg-white">
              <button aria-label="إنقاص" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={16} /></button>
              <span className="w-10 text-center">{qty}</span>
              <button aria-label="زيادة" className="p-3" onClick={() => setQty((q) => Math.min(part.stock || 1, q + 1))}><Plus size={16} /></button>
            </div>
            <button disabled={!inStock} onClick={() => addToCart(part.id, qty)} className="btn-dark">أضف إلى السلة</button>
            <a href={whatsappUrl(settings.whatsappNumber, partMessage(part))} target="_blank" rel="noopener noreferrer" className="btn-ghost"><MessageCircle size={16} /> واتساب</a>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16"><h2 className="mb-6 text-2xl font-light">قطع مشابهة</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{related.map((p) => <PartCard key={p.id} part={p} />)}</div></section>
      )}
    </div>
  );
}
