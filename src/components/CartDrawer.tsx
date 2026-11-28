"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { SafeImage } from "./ui";

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cart, parts, setQty, removeFromCart, cartTotal, settings } = useStore();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setCartOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  const lines = cart.flatMap((l) => { const p = parts.find((x) => x.id === l.partId); return p ? [{ ...l, part: p }] : []; });

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
          <motion.aside role="dialog" aria-label="سلة قطع الغيار" aria-modal="true"
            className="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.35 }}>
            <div className="flex items-center justify-between border-b border-noir/10 p-5">
              <h2 className="text-lg font-medium">سلة قطع الغيار</h2>
              <button onClick={() => setCartOpen(false)} aria-label="إغلاق" className="p-1"><X size={22} /></button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {lines.length === 0 && <p className="py-16 text-center text-muted">السلة فارغة.</p>}
              {lines.map(({ part, qty }) => (
                <div key={part.id} className="flex gap-4 border-b border-noir/10 pb-4">
                  <SafeImage src={part.image} alt={part.name} className="h-20 w-20 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{part.name}</p>
                    <p className="text-xs text-muted">{part.brand} · {part.partNumber}</p>
                    <p className="mt-1 text-sm text-champagne">{formatPrice(part.price, settings.currency)}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center border border-noir/15">
                        <button aria-label="إنقاص" className="p-2" onClick={() => setQty(part.id, qty - 1)}><Minus size={14} /></button>
                        <span className="w-8 text-center text-sm">{qty}</span>
                        <button aria-label="زيادة" className="p-2" onClick={() => setQty(part.id, qty + 1)}><Plus size={14} /></button>
                      </div>
                      <button aria-label="حذف" onClick={() => removeFromCart(part.id)} className="p-2 text-muted hover:text-red-600"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 border-t border-noir/10 p-5">
              <div className="flex justify-between text-lg"><span>الإجمالي</span><span>{formatPrice(cartTotal, settings.currency)}</span></div>
              <Link href="/checkout" onClick={() => setCartOpen(false)} aria-disabled={lines.length === 0}
                className={`btn-dark w-full ${lines.length === 0 ? "pointer-events-none opacity-40" : ""}`}>إتمام الطلب (استفسار)</Link>
              <p className="text-center text-xs text-muted">لا توجد بوابة دفع — يتم تأكيد الطلب والسعر النهائي عبر التواصل.</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
