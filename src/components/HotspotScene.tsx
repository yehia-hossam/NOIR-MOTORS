"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { SafeImage, SectionHeading } from "./ui";

interface Spot { key: string; label: string; x: number; y: number; imageIndex: number; body: (engine: string, ext: string, int: string, hp: string) => string }

/** Positions are percentages of the showcase image; tune per image if needed. */
const SPOTS: Spot[] = [
  { key: "engine", label: "المحرك", x: 30, y: 52, imageIndex: 2, body: (e, _x, _i, hp) => `${e}. قوة ${hp} تمنح استجابة فورية وصوتًا مميزًا.` },
  { key: "exterior", label: "التصميم الخارجي", x: 50, y: 38, imageIndex: 0, body: (_e, x) => `خطوط منحوتة بدقة بلون ${x} وتفاصيل انسيابية تقلل مقاومة الهواء.` },
  { key: "cabin", label: "المقصورة", x: 62, y: 46, imageIndex: 1, body: (_e, _x, i) => `مقصورة مصنوعة يدويًا بتجهيز ${i} وتقنيات راحة متقدمة.` },
  { key: "wheels", label: "العجلات", x: 74, y: 70, imageIndex: 0, body: () => "عجلات خفيفة الوزن مع أنظمة فرامل عالية الأداء لثبات استثنائي." },
];

export default function HotspotScene() {
  const { cars } = useStore();
  const car = useMemo(() => cars.find((c) => c.featured && c.images.length > 0) ?? cars.find((c) => c.images.length > 0), [cars]);
  const [active, setActive] = useState<string>("exterior");
  if (!car) return null;
  const spot = SPOTS.find((s) => s.key === active) ?? SPOTS[0];
  const hp = car.specs.find((s) => s.label === "القوة")?.value ?? "";
  const panelImg = car.images[spot.imageIndex % car.images.length];

  return (
    <section className="bg-graphite py-20 text-white md:py-28">
      <div className="container-x">
        <SectionHeading light eyebrow="التجربة التفاعلية" title="اكتشف التفاصيل التي تصنع الفرق" text={`استكشف ${car.brand} ${car.model} نقطة بنقطة.`} />
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden bg-noir">
            <SafeImage src={car.images[0]} alt={`${car.brand} ${car.model}`} className="h-full w-full object-cover opacity-90" />
            {SPOTS.map((s) => (
              <button key={s.key} onMouseEnter={() => setActive(s.key)} onClick={() => setActive(s.key)} onFocus={() => setActive(s.key)}
                aria-label={s.label} aria-pressed={active === s.key} style={{ left: `${s.x}%`, top: `${s.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2">
                <span className={cn("relative flex h-9 w-9 items-center justify-center border backdrop-blur transition", active === s.key ? "border-champagne bg-champagne text-noir" : "border-white/60 bg-black/40 text-white")}>
                  <Plus size={16} />
                  {active !== s.key && <span className="absolute inset-0 animate-ping border border-white/40" />}
                </span>
                <span className="absolute start-11 top-1/2 hidden -translate-y-1/2 whitespace-nowrap bg-black/60 px-2 py-1 text-xs backdrop-blur md:block">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-col border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <AnimatePresence mode="wait">
              <motion.div key={spot.key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                <SafeImage src={panelImg} alt={spot.label} className="mb-5 aspect-[16/9] w-full object-cover" />
                <p className="eyebrow">{spot.label}</p>
                <p className="mt-3 leading-8 text-white/75">{spot.body(car.engine, car.exteriorColor, car.interiorColor, hp)}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {SPOTS.map((s) => (
                <button key={s.key} onClick={() => setActive(s.key)} className={cn("border px-3 py-1.5 text-xs transition", active === s.key ? "border-champagne text-champagne" : "border-white/15 text-white/60 hover:text-white")}>{s.label}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
