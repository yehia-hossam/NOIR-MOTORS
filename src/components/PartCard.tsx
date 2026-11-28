"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { PART_CATEGORY_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import type { Part } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Badge, SafeImage } from "./ui";

export default function PartCard({ part }: { part: Part }) {
  const { addToCart, settings } = useStore();
  const inStock = part.stock > 0;
  return (
    <article className="group flex flex-col bg-white shadow-sm transition-shadow hover:shadow-xl">
      <Link href={`/parts/${part.slug}`} className="relative block aspect-square overflow-hidden bg-graphite">
        <SafeImage src={part.image} alt={part.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute start-3 top-3"><Badge tone={inStock ? "light" : "red"}>{inStock ? "متوفر" : "نفد المخزون"}</Badge></div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-muted">{part.brand} · {PART_CATEGORY_LABEL[part.category]}</p>
        <h3 className="mt-1 text-sm font-medium leading-6"><Link href={`/parts/${part.slug}`}>{part.name}</Link></h3>
        <p dir="ltr" className="mt-1 text-start text-[11px] text-muted">{part.partNumber}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-champagne">{formatPrice(part.price, settings.currency)}</span>
          <button disabled={!inStock} onClick={() => addToCart(part.id)} aria-label={`أضف ${part.name} إلى السلة`} className="flex h-9 w-9 items-center justify-center bg-noir text-white transition hover:bg-champagne hover:text-noir disabled:opacity-30">
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
