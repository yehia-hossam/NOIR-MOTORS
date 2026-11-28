import type { Metadata } from "next";
import { SellForm } from "@/components/forms";
import { PageHeader, Reveal } from "@/components/ui";
import { SELL_BENEFITS, SELL_STEPS } from "@/lib/content";

export const metadata: Metadata = { title: "بيع سيارتك", description: "اعرض سيارتك الفاخرة للبيع عبر NOIR MOTORS بتقييم احترافي ووصول لمشترين جادين.", openGraph: { title: "بيع سيارتك | NOIR MOTORS" } };

export default function SellPage() {
  return (
    <>
      <PageHeader eyebrow="بيع سيارتك" title="سيارتك تستحق مشتريًا يقدّرها" text="تقييم عادل، عرض راقٍ، وإدارة كاملة للصفقة." />
      <section className="container-x py-16 md:py-24">
        <h2 className="mb-10 text-3xl font-light">كيف تعمل الخدمة</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SELL_STEPS.map((s) => (
            <Reveal key={s.n}><p className="text-4xl font-light text-champagne">{s.n}</p><h3 className="mt-3 text-lg font-medium">{s.title}</h3><p className="mt-2 text-sm leading-7 text-muted">{s.text}</p></Reveal>
          ))}
        </div>
      </section>
      <section className="bg-graphite py-16 text-white">
        <div className="container-x"><h2 className="mb-8 text-3xl font-light">المزايا</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SELL_BENEFITS.map((b) => <li key={b} className="border border-white/10 p-5 text-sm">{b}</li>)}</ul></div>
      </section>
      <section className="container-x max-w-3xl py-16 md:py-24" id="form">
        <h2 className="mb-8 text-3xl font-light">أرسل بيانات سيارتك</h2>
        <div className="bg-white p-6 md:p-8"><SellForm /></div>
      </section>
    </>
  );
}
