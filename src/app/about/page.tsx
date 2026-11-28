import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { WHY_US } from "@/lib/content";

export const metadata: Metadata = { title: "من نحن", description: "تعرّف على NOIR MOTORS: شغف بالسيارات الفاخرة وخدمة بمعايير استثنائية.", openGraph: { title: "من نحن | NOIR MOTORS" } };

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="من نحن" title="نؤمن أن لكل سيارة حكاية" />
      <section className="container-x max-w-3xl py-16 text-lg leading-10 text-muted">
        <p>بدأ NOIR MOTORS من شغف حقيقي بالسيارات التي تحمل هوية وتاريخًا وأداءً لا يُنسى. نختار كل سيارة كما يختار الخبير قطعة فنية: بعين دقيقة ومعايير صارمة.</p>
        <p className="mt-6">نخدم أصحاب المعارض ومحبي السيارات الفاخرة والمقتنين، ونقدّم منصة واحدة تجمع البيع والتأجير وقطع الغيار، بشفافية واحترافية تليق بالعلامات التي نمثلها.</p>
      </section>
      <section className="bg-graphite py-16 text-white"><div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_US.map((w) => <div key={w.n}><p className="text-3xl text-champagne">{w.n}</p><h3 className="mt-3">{w.title}</h3><p className="mt-2 text-sm leading-7 text-white/55">{w.text}</p></div>)}
      </div></section>
    </>
  );
}
