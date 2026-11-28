"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, MapPin, MessageCircle, Maximize2, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CAR_CATEGORY_LABEL, CONDITION_LABEL, FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import { cn, formatKm, formatPrice } from "@/lib/utils";
import { carMessage, rentalMessage, whatsappUrl } from "@/lib/whatsapp";
import CarCard from "./CarCard";
import { CarInquiryForm } from "./forms";
import { SafeImage } from "./ui";

function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const n = images.length;
  const go = useCallback((d: number) => setI((p) => (p + d + n) % n), [n]);
  useEffect(() => {
    if (!full) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setFull(false); if (e.key === "ArrowLeft") go(1); if (e.key === "ArrowRight") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [full, go]);
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden bg-graphite">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <SafeImage src={images[i]} alt={`${alt} - ${i + 1}`} eager className="h-full w-full object-cover" />
          </motion.div>
        </AnimatePresence>
        <button onClick={() => setFull(true)} aria-label="ملء الشاشة" className="absolute end-3 top-3 bg-black/50 p-2 text-white backdrop-blur"><Maximize2 size={18} /></button>
        {n > 1 && (<>
          <button onClick={() => go(-1)} aria-label="السابق" className="absolute end-3 top-1/2 -translate-y-1/2 bg-black/50 p-2 text-white backdrop-blur"><ChevronRight size={20} /></button>
          <button onClick={() => go(1)} aria-label="التالي" className="absolute start-3 top-1/2 -translate-y-1/2 bg-black/50 p-2 text-white backdrop-blur"><ChevronLeft size={20} /></button>
        </>)}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
        {images.map((src, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`صورة ${k + 1}`} className={cn("aspect-[4/3] overflow-hidden border-2 transition", k === i ? "border-champagne" : "border-transparent opacity-60 hover:opacity-100")}>
            <SafeImage src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {full && (
          <motion.div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="معرض الصور">
            <button onClick={() => setFull(false)} aria-label="إغلاق" className="absolute end-4 top-4 p-2 text-white"><X size={28} /></button>
            {n > 1 && <button onClick={() => go(-1)} aria-label="السابق" className="absolute end-4 top-1/2 p-2 text-white"><ChevronRight size={32} /></button>}
            <SafeImage src={images[i]} alt={alt} className="max-h-[88vh] max-w-full object-contain" />
            {n > 1 && <button onClick={() => go(1)} aria-label="التالي" className="absolute start-4 top-1/2 p-2 text-white"><ChevronLeft size={32} /></button>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CarDetail({ slug }: { slug: string }) {
  const { cars, favorites, toggleFavorite, settings, ready } = useStore();
  const car = cars.find((c) => c.slug === slug);

  if (!car) {
    return (
      <div className="container-x py-32 text-center">
        <p className="text-muted">{ready ? "لم يتم العثور على هذه السيارة." : "جارٍ التحميل..."}</p>
        <Link href="/cars" className="btn-dark mt-6">العودة للسيارات</Link>
      </div>
    );
  }
  const fav = favorites.includes(car.id);
  const similar = cars.filter((c) => c.id !== car.id && (c.category === car.category || c.brand === car.brand)).slice(0, 3);
  const wa = whatsappUrl(settings.whatsappNumber, car.forSale ? carMessage(car, settings) : rentalMessage(car, settings));

  return (
    <div className="container-x py-10 md:py-14">
      <nav aria-label="مسار التنقل" className="mb-6 text-xs text-muted"><Link href="/cars" className="hover:text-champagne">السيارات</Link> / {car.brand} {car.model}</nav>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div><Gallery images={car.images} alt={`${car.brand} ${car.model}`} /></div>
        <div>
          <p className="text-sm text-muted">{car.brand} · {CAR_CATEGORY_LABEL[car.category]} · {CONDITION_LABEL[car.condition]}</p>
          <h1 className="mt-2 text-3xl font-light md:text-4xl">{car.model} <span className="text-muted">{car.year}</span></h1>
          <div className="mt-5 space-y-1">
            {car.forSale && <p className="text-3xl text-champagne">{formatPrice(car.price, settings.currency)}</p>}
            {car.forRent && (
              <p className="text-sm text-muted">إيجار: {formatPrice(car.rentDaily, settings.currency)} يوميًا · {formatPrice(car.rentWeekly, settings.currency)} أسبوعيًا · {formatPrice(car.rentMonthly, settings.currency)} شهريًا</p>
            )}
          </div>
          <p className="mt-4 flex items-center gap-4 text-sm">
            <span className={cn("px-2.5 py-1 text-xs", car.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800")}>{car.available ? "متاح" : "غير متاح"}</span>
            <span className="flex items-center gap-1 text-muted"><MapPin size={14} /> {car.location}</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageCircle size={18} /> واتساب</a>
            <button onClick={() => toggleFavorite(car.id)} aria-pressed={fav} className="btn-ghost"><Heart size={18} className={fav ? "fill-red-600 text-red-600" : ""} /> {fav ? "في المفضلة" : "أضف للمفضلة"}</button>
          </div>
          <div className="mt-8 bg-white p-6">
            <h2 className="mb-4 text-lg font-medium">استفسار عن السيارة</h2>
            <CarInquiryForm car={car} />
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-xl font-medium">الوصف</h2>
          <p className="leading-9 text-muted">{car.description}</p>
          <h2 className="mb-4 mt-10 text-xl font-medium">المميزات</h2>
          <ul className="grid gap-2 sm:grid-cols-2">{car.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm"><span className="h-1.5 w-1.5 bg-champagne" />{f}</li>)}</ul>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-medium">المواصفات</h2>
          <dl className="divide-y divide-noir/10 bg-white">
            {[["السنة", String(car.year)], ["المسافة", formatKm(car.mileage)], ["ناقل الحركة", TRANSMISSION_LABEL[car.transmission]], ["الوقود", FUEL_LABEL[car.fuel]], ["المحرك", car.engine], ["اللون الخارجي", car.exteriorColor], ["لون المقصورة", car.interiorColor], ...car.specs.filter((s) => !["المحرك", "ناقل الحركة", "اللون الخارجي", "لون المقصورة"].includes(s.label)).map((s) => [s.label, s.value])].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 px-5 py-3 text-sm"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-light">سيارات مشابهة</h2>
          <div className="grid gap-6 md:grid-cols-3">{similar.map((c) => <CarCard key={c.id} car={c} />)}</div>
        </section>
      )}
    </div>
  );
}
