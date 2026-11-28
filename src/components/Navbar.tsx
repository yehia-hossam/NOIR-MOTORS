"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const path = usePathname();
  const { favorites, cartCount, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <nav aria-label="التنقل الرئيسي"
        className={cn("fixed inset-x-0 top-0 z-40 text-white transition-all duration-500", scrolled || open ? "border-b border-white/10 bg-noir/75 py-3 backdrop-blur-xl" : "bg-transparent py-5")}>
        <div className="container-x flex items-center justify-between gap-6">
          <Link href="/" className="text-lg font-semibold tracking-[0.35em]" aria-label="NOIR MOTORS">
            NOIR<span className="text-champagne"> MOTORS</span>
          </Link>
          <ul className="hidden items-center gap-6 text-sm xl:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={cn("transition-colors hover:text-champagne", path === l.href ? "text-champagne" : "text-white/80")}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <Link href="/favorites" aria-label="المفضلة" className="relative p-2.5 hover:text-champagne">
              <Heart size={20} />
              {favorites.length > 0 && <span className="absolute end-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-champagne px-1 text-[10px] text-noir">{favorites.length}</span>}
            </Link>
            <button onClick={() => setCartOpen(true)} aria-label="سلة قطع الغيار" className="relative p-2.5 hover:text-champagne">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="absolute end-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-champagne px-1 text-[10px] text-noir">{cartCount}</span>}
            </button>
            <button className="p-2.5 xl:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 overflow-y-auto bg-noir/95 px-6 pb-10 pt-24 backdrop-blur-xl xl:hidden">
            <ul className="space-y-1">
              {NAV_LINKS.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link href={l.href} className={cn("block border-b border-white/10 py-4 text-2xl font-light", path === l.href ? "text-champagne" : "text-white")}>{l.label}</Link>
                </motion.li>
              ))}
              <li><Link href="/admin" className="block py-4 text-sm text-white/40">لوحة الإدارة (تجريبية)</Link></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
