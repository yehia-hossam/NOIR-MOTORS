"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { CAR_CATEGORY_LABEL, FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import type { Car } from "@/lib/types";
import { cn, formatKm, formatPrice } from "@/lib/utils";
import { Badge, SafeImage } from "./ui";

export default function CarCard({ car, view = "grid", rentMode = false }: { car: Car; view?: "grid" | "list"; rentMode?: boolean }) {
  const { favorites, toggleFavorite, settings } = useStore();
  const fav = favorites.includes(car.id);
  const showRent = rentMode || (!car.forSale && car.forRent);
  return (
    <article className={cn("group overflow-hidden bg-white shadow-sm transition-shadow hover:shadow-xl", view === "list" && "md:flex")}>
      <div className={cn("relative overflow-hidden bg-graphite", view === "list" ? "aspect-[16/10] md:aspect-auto md:w-80 md:shrink-0" : "aspect-[16/10]")}>
        <Link href={`/cars/${car.slug}`} aria-label={`${car.brand} ${car.model}`}>
          <SafeImage src={car.images[0]} alt={`${car.brand} ${car.model}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          {!car.available && <Badge tone="red">غير متاح</Badge>}
          {car.forSale && <Badge tone="gold">للبيع</Badge>}
          {car.forRent && <Badge tone="dark">للإيجار</Badge>}
        </div>
        <button onClick={() => toggleFavorite(car.id)} aria-pressed={fav} aria-label={fav ? "إزالة من المفضلة" : "أضف إلى المفضلة"}
          className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center bg-white/80 backdrop-blur transition hover:bg-white">
          <Heart size={17} className={fav ? "fill-red-600 text-red-600" : ""} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-muted">{car.brand} · {CAR_CATEGORY_LABEL[car.category]}</p>
        <h3 className="mt-1 text-lg font-medium"><Link href={`/cars/${car.slug}`}>{car.model}</Link></h3>
        <p className="mt-2 text-xs leading-6 text-muted">{car.year} · {formatKm(car.mileage)} · {TRANSMISSION_LABEL[car.transmission]} · {FUEL_LABEL[car.fuel]}</p>
        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            {showRent ? (
              <p className="text-lg text-champagne">{formatPrice(car.rentDaily, settings.currency)} <span className="text-xs text-muted">/ يوم</span></p>
            ) : (
              <p className="text-lg text-champagne">{formatPrice(car.price, settings.currency)}</p>
            )}
          </div>
          <Link href={`/cars/${car.slug}`} className="text-sm underline-offset-4 hover:text-champagne hover:underline">التفاصيل</Link>
        </div>
      </div>
    </article>
  );
}
