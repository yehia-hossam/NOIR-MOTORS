"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { CheckoutForm } from "./forms";
import { SafeImage, SuccessNote } from "./ui";

export default function CheckoutView() {
  const { cart, parts, cartTotal, settings } = useStore();
  const [done, setDone] = useState(false);
  const lines = cart.flatMap((l) => { const p = parts.find((x) => x.id === l.partId); return p ? [{ ...l, part: p }] : []; });
  if (done) return <div className="container-x max-w-xl py-16"><SuccessNote>تم إرسال طلبك (حفظ تجريبي محلي). سنتواصل لتأكيد التوفر والسعر والشحن.</SuccessNote><Link href="/parts" className="btn-dark mt-6">متابعة التسوق</Link></div>;
  return (
    <div className="container-x grid gap-10 py-12 lg:grid-cols-2">
      <div className="bg-white p-6 md:p-8"><CheckoutForm onDone={() => setDone(true)} /></div>
      <div>
        <h2 className="mb-4 text-xl font-medium">ملخص الطلب</h2>
        {lines.length === 0 ? <p className="text-muted">السلة فارغة. <Link href="/parts" className="underline">تصفح القطع</Link></p> : (
          <ul className="divide-y divide-noir/10 bg-white">
            {lines.map(({ part, qty }) => (
              <li key={part.id} className="flex items-center gap-4 p-4"><SafeImage src={part.image} alt={part.name} className="h-14 w-14 object-cover" /><span className="flex-1 text-sm">{part.name} × {qty}</span><span className="text-sm">{formatPrice(part.price * qty, settings.currency)}</span></li>
            ))}
            <li className="flex justify-between p-4 text-lg"><span>الإجمالي</span><span className="text-champagne">{formatPrice(cartTotal, settings.currency)}</span></li>
          </ul>
        )}
      </div>
    </div>
  );
}
