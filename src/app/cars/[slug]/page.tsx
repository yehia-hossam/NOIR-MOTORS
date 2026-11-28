import type { Metadata } from "next";
import CarDetail from "@/components/CarDetail";
import { seedCars } from "@/lib/data/seed-cars";

interface Props { params: { slug: string } }

/** Seed cars are pre-rendered; admin-created cars resolve on the client from shared data. */
export function generateStaticParams() { return seedCars.map((c) => ({ slug: c.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const car = seedCars.find((c) => c.slug === params.slug);
  if (!car) return { title: "تفاصيل السيارة" };
  const title = `${car.brand} ${car.model} ${car.year}`;
  return { title, description: car.description, openGraph: { title, description: car.description, images: car.images[0] ? [car.images[0]] : [] } };
}

export default function CarPage({ params }: Props) {
  const car = seedCars.find((c) => c.slug === params.slug);
  const ld = car && {
    "@context": "https://schema.org", "@type": "Car", name: `${car.brand} ${car.model}`, brand: { "@type": "Brand", name: car.brand },
    model: car.model, vehicleModelDate: String(car.year), mileageFromOdometer: { "@type": "QuantitativeValue", value: car.mileage, unitCode: "KMT" },
    image: car.images, description: car.description,
    offers: car.forSale ? { "@type": "Offer", price: car.price, priceCurrency: "USD", availability: car.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } : undefined,
  };
  return (
    <div className="pt-24">
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <CarDetail slug={params.slug} />
    </div>
  );
}
