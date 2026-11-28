"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { SERVICES, WHY_US } from "@/lib/content";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import CarCard from "./CarCard";
import PartCard from "./PartCard";
import { Reveal, SafeImage, SectionHeading } from "./ui";

const more = (href: string, label: string, dark = false) => (
  <Link href={href} className={`inline-flex items-center gap-2 text-sm hover:text-champagne ${dark ? "text-white" : ""}`}>{label} <ArrowLeft size={16} /></Link>
);

export function FeaturedCars() {
  const { cars } = useStore();
  const list = cars.filter((c) => c.featured).slice(0, 3);
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="مختارات" title="سيارات مميزة" text="انتقاء يدوي لأبرز السيارات في معرضنا." action={more("/cars", "كل السيارات")} />
        <div className="grid gap-6 md:grid-cols-3">{list.map((c, i) => <Reveal key={c.id} delay={i * 0.08}><CarCard car={c} /></Reveal>)}</div>
      </div>
    </section>
  );
}

export function LatestInventory() {
  const { cars } = useStore();
  const [first, ...rest] = useMemo(() => [...cars].filter((c) => c.available).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5), [cars]);
  if (!first) return null;
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="وصل حديثًا" title="أحدث المعروضات" action={more("/cars?sort=newest", "عرض الكل")} />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal><CarCard car={first} /></Reveal>
          <div className="grid gap-6 sm:grid-cols-2">{rest.map((c, i) => <Reveal key={c.id} delay={i * 0.06}><CarCard car={c} /></Reveal>)}</div>
        </div>
      </div>
    </section>
  );
}

export function RentalShowcase() {
  const { cars, settings } = useStore();
  const list = cars.filter((c) => c.forRent && c.available).slice(0, 3);
  return (
    <section className="bg-noir py-20 text-white md:py-28">
      <div className="container-x">
        <SectionHeading light eyebrow="التأجير" title="قُد حلمك ليوم أو لشهر" text="أسطول فاخر بعقود مرنة وخدمة توصيل." action={more("/rent", "كل سيارات التأجير", true)} />
        <div className="grid gap-px bg-white/10 md:grid-cols-3">
          {list.map((c) => (
            <Link key={c.id} href={`/cars/${c.slug}`} className="group relative block bg-noir">
              <div className="aspect-[4/3] overflow-hidden"><SafeImage src={c.images[0]} alt={c.model} className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" /></div>
              <div className="p-6">
                <p className="text-xs text-white/50">{c.brand}</p>
                <h3 className="text-xl font-light">{c.model}</h3>
                <p className="mt-3 text-champagne">{formatPrice(c.rentDaily, settings.currency)} <span className="text-xs text-white/50">/ يوم</span></p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="خدماتنا" title="خدمات تليق بشغفك" action={more("/services", "كل الخدمات")} />
        <div className="grid gap-px bg-noir/10 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06} className="bg-ivory p-8 transition-colors hover:bg-white">
              <p className="text-xs text-champagne">0{i + 1}</p>
              <h3 className="mt-4 text-xl font-medium">{s.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartsShowcase() {
  const { parts } = useStore();
  const list = [...parts].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="قطع الغيار" title="قطع أصلية لأداء دائم" action={more("/parts", "تسوّق القطع")} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">{list.map((p) => <PartCard key={p.id} part={p} />)}</div>
      </div>
    </section>
  );
}

export function BrandStory() {
  const { cars } = useStore();
  const img = cars.find((c) => c.category === "classic")?.images[0];
  return (
    <section className="py-20 md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal><SafeImage src={img} alt="قصتنا" className="aspect-[4/5] w-full object-cover" /></Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow mb-3">قصتنا</p>
          <h2 className="text-3xl font-light leading-tight md:text-5xl">شغف بالسيارات، وحرفة في الاختيار.</h2>
          <p className="mt-6 leading-9 text-muted">وُلد NOIR MOTORS من إيمان بأن السيارة الفاخرة ليست وسيلة نقل فحسب، بل قصة وهوية. نجمع أندر السيارات وأرقاها، ونرافقك في كل خطوة بخبرة صادقة وشفافية لا تتنازل.</p>
          <Link href="/about" className="btn-dark mt-8">اعرف المزيد</Link>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="bg-graphite py-20 text-white md:py-28">
      <div className="container-x">
        <SectionHeading light eyebrow="لماذا نحن" title="معايير لا نتنازل عنها" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w) => (
            <Reveal key={w.n}><p className="text-4xl font-light text-champagne">{w.n}</p><h3 className="mt-4 text-lg">{w.title}</h3><p className="mt-2 text-sm leading-7 text-white/55">{w.text}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <div className="bg-noir px-6 py-16 text-center text-white md:py-24">
          <h2 className="mx-auto max-w-3xl text-3xl font-light leading-tight md:text-5xl">هل تبحث عن السيارة المثالية؟ أو تريد عرض سيارتك؟</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">فريقنا جاهز لخدمتك بخصوصية واحترافية.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary">تواصل معنا</Link>
            <Link href="/sell" className="btn-ghost">اعرض سيارتك</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
