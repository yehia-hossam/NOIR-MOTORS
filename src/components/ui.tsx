"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Image with branded fallback so a dead URL never shows a broken icon. */
export function SafeImage({ src, alt, className, eager }: { src?: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={cn("flex items-center justify-center bg-graphite text-[10px] tracking-[0.5em] text-champagne/60", className)}>
        NOIR
      </div>
    );
  }
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className={className} />;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, text, light, action }: { eyebrow: string; title: string; text?: string; light?: boolean; action?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className={cn("text-3xl font-light leading-tight md:text-5xl", light ? "text-white" : "text-noir")}>{title}</h2>
        {text && <p className={cn("mt-4 leading-8", light ? "text-white/60" : "text-muted")}>{text}</p>}
      </div>
      {action}
    </div>
  );
}

/** Dark page banner used by every inner page (nav is transparent over it). */
export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <header className="relative overflow-hidden bg-noir pb-14 pt-36 text-white md:pb-20 md:pt-44">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 80% at 80% 0%, rgba(185,161,123,0.18), transparent 70%)" }} />
      <div className="container-x relative">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-light leading-tight md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl leading-8 text-white/60">{text}</p>}
      </div>
    </header>
  );
}

export function Field({ label, error, children, className }: { label: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
      {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function SuccessNote({ children }: { children: ReactNode }) {
  return <div role="status" className="border border-champagne bg-champagne/10 p-4 text-sm leading-7">{children}</div>;
}

export function Badge({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "gold" | "dark" | "red" }) {
  const tones = { light: "bg-white/90 text-noir", gold: "bg-champagne text-noir", dark: "bg-noir/80 text-white", red: "bg-red-700 text-white" };
  return <span className={cn("px-2.5 py-1 text-[11px] font-medium backdrop-blur", tones[tone])}>{children}</span>;
}
