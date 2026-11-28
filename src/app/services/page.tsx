import type { Metadata } from "next";
import { PageHeader, Reveal } from "@/components/ui";
import { SERVICES } from "@/lib/content";

export const metadata: Metadata = { title: "خدماتنا", description: "شراء وبيع وتأجير السيارات الفاخرة، قطع الغيار، الاستقدام والاستشارات.", openGraph: { title: "خدماتنا | NOIR MOTORS" } };

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="خدماتنا" title="تجربة متكاملة من الاختيار حتى التسليم" />
      <section className="container-x grid gap-px py-16 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} className="border border-noir/10 bg-white p-10"><p className="text-xs text-champagne">0{i + 1}</p><h2 className="mt-4 text-2xl font-light">{s.title}</h2><p className="mt-3 leading-8 text-muted">{s.text}</p></Reveal>
        ))}
      </section>
    </>
  );
}
