import type { Metadata } from "next";
import PartDetail from "@/components/PartDetail";
import { seedParts } from "@/lib/data/seed-parts";

interface Props { params: { slug: string } }

export function generateStaticParams() { return seedParts.map((p) => ({ slug: p.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const p = seedParts.find((x) => x.slug === params.slug);
  if (!p) return { title: "تفاصيل القطعة" };
  return { title: p.name, description: p.description, openGraph: { title: p.name, description: p.description } };
}

export default function PartPage({ params }: Props) {
  const p = seedParts.find((x) => x.slug === params.slug);
  const ld = p && { "@context": "https://schema.org", "@type": "Product", name: p.name, brand: { "@type": "Brand", name: p.brand }, sku: p.partNumber, description: p.description, offers: { "@type": "Offer", price: p.price, priceCurrency: "USD" } };
  return (
    <div className="pt-24">
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <PartDetail slug={params.slug} />
    </div>
  );
}
