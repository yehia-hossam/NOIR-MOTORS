"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import CarCard from "./CarCard";

export default function FavoritesView() {
  const { cars, favorites } = useStore();
  const list = cars.filter((c) => favorites.includes(c.id));
  return (
    <div className="container-x py-12">
      {list.length === 0 ? (
        <div className="bg-white p-14 text-center"><p className="text-muted">لم تضف أي سيارة إلى المفضلة بعد.</p><Link href="/cars" className="btn-dark mt-6">تصفح السيارات</Link></div>
      ) : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CarCard key={c.id} car={c} />)}</div>}
    </div>
  );
}
