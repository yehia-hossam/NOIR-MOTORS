"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CATEGORY_ACCENT, CAR_CATEGORY_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import { cn, formatKm, formatPrice } from "@/lib/utils";
import { SafeImage } from "./ui";

/**
 * Cinematic hero. Phases: 0 = black / lights off, 1 = vehicle entrance, 2 = headlights on + reveal.
 * Headlight glow is CSS only (radial gradients) layered on the real photograph.
 */
export default function Hero() {
  const { cars, settings } = useStore();
  const reduce = useReducedMotion();
  const featured = useMemo(() => cars.filter((c) => c.featured && c.images.length > 0).slice(0, 5), [cars]);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    if (reduce) { setPhase(2); return; }
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [reduce]);

  const car = featured[Math.min(idx, Math.max(featured.length - 1, 0))];
  const accent = car ? CATEGORY_ACCENT[car.category] : "#B9A17B";
  const lit = phase === 2;

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-noir text-white" aria-label="السيارات المميزة">
      <div className="pointer-events-none absolute inset-0 transition-all duration-1000"
        style={{ background: `radial-gradient(70% 55% at 50% 62%, ${accent}${lit ? "40" : "10"}, transparent 70%)` }} />

      {car && (
        <div className="absolute inset-x-0 top-[12%] mx-auto h-[52vh] w-full max-w-6xl md:top-[8%] md:h-[66vh]">
          <AnimatePresence mode="wait">
            <motion.div key={car.id} className="absolute inset-0"
              initial={{ opacity: 0, scale: reduce ? 1 : 1.12, y: reduce ? 0 : 50 }}
              animate={phase === 0 ? { opacity: 0 } : { opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
              <SafeImage src={car.images[0]} alt={`${car.brand} ${car.model}`} eager
                className="h-full w-full object-cover [mask-image:radial-gradient(ellipse_60%_65%_at_50%_55%,#000_45%,transparent_100%)]" />
            </motion.div>
          </AnimatePresence>
          {/* Headlights: two soft hot-spots + a diffuse beam, fading in at phase 2. */}
          <div className={cn("pointer-events-none absolute inset-0 transition-opacity duration-[1800ms]", lit ? "opacity-100" : "opacity-0")} aria-hidden>
            <div className="absolute left-[34%] top-[58%] h-14 w-14 rounded-full bg-white/70 blur-xl mix-blend-screen" />
            <div className="absolute left-[60%] top-[58%] h-14 w-14 rounded-full bg-white/70 blur-xl mix-blend-screen" />
            <div className="absolute inset-x-[20%] top-[56%] h-40 blur-3xl mix-blend-screen" style={{ background: `radial-gradient(ellipse at center, ${accent}66, transparent 70%)` }} />
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-noir via-noir/80 to-transparent" />

      <motion.p className="absolute inset-x-0 top-28 text-center text-xs tracking-[0.8em] text-white/40 md:top-32"
        initial={{ opacity: 0, letterSpacing: "1.4em" }} animate={phase >= 1 ? { opacity: 1, letterSpacing: "0.8em" } : {}} transition={{ duration: 2 }}>
        {settings.siteName}
      </motion.p>

      {phase < 2 && (
        <button onClick={() => setPhase(2)} className="absolute end-5 top-28 z-20 border border-white/20 px-3 py-1.5 text-xs text-white/70 hover:text-champagne md:top-32">تخطي المقدمة</button>
      )}

      <div className="container-x relative z-10 mt-auto pb-10 pt-[58vh] md:pb-14 md:pt-[62vh]">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={lit ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 1 }}>
            <h1 className="text-4xl font-light leading-[1.25] md:text-6xl">السيارات التي تستحق أن تُروى.</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/65 md:text-lg">اكتشف عالمًا يجمع بين القوة، التصميم، والأداء الاستثنائي.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cars" className="btn-primary">استكشف السيارات <ArrowLeft size={16} /></Link>
              <Link href="/sell" className="btn-ghost text-white">اعرض سيارتك</Link>
            </div>
          </motion.div>

          {car && (
            <motion.div initial={{ opacity: 0 }} animate={lit ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 1, delay: 0.3 }}
              className="border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <AnimatePresence mode="wait">
                <motion.div key={car.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <p className="text-xs" style={{ color: accent }}>{CAR_CATEGORY_LABEL[car.category]} · {car.year}</p>
                  <h2 className="mt-1 text-2xl font-light">{car.brand} {car.model}</h2>
                  <dl className="mt-4 grid grid-cols-3 gap-3 text-xs">
                    <div><dt className="text-white/40">المحرك</dt><dd className="mt-1 leading-5">{car.engine}</dd></div>
                    <div><dt className="text-white/40">المسافة</dt><dd className="mt-1">{formatKm(car.mileage)}</dd></div>
                    <div><dt className="text-white/40">السعر</dt><dd className="mt-1" style={{ color: accent }}>{formatPrice(car.price, settings.currency)}</dd></div>
                  </dl>
                  <Link href={`/cars/${car.slug}`} className="mt-4 inline-block text-sm underline-offset-4 hover:underline" style={{ color: accent }}>عرض التفاصيل</Link>
                </motion.div>
              </AnimatePresence>
              <div className="mt-5 flex gap-2" role="tablist" aria-label="اختيار السيارة المميزة">
                {featured.map((f, i) => (
                  <button key={f.id} role="tab" aria-selected={i === idx} aria-label={`${f.brand} ${f.model}`} onClick={() => setIdx(i)}
                    className={cn("h-14 flex-1 overflow-hidden border transition", i === idx ? "border-champagne opacity-100" : "border-white/10 opacity-50 hover:opacity-90")}>
                    <SafeImage src={f.images[0]} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
