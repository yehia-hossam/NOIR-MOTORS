import type { MetadataRoute } from "next";
import { seedCars } from "@/lib/data/seed-cars";
import { seedParts } from "@/lib/data/seed-parts";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/cars", "/rent", "/sell", "/parts", "/services", "/about", "/contact"].map((p) => ({ url: `${SITE}${p}` }));
  return [...pages, ...seedCars.map((c) => ({ url: `${SITE}/cars/${c.slug}` })), ...seedParts.map((p) => ({ url: `${SITE}/parts/${p.slug}` }))];
}
