"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useStore } from "@/lib/store";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

export default function Footer() {
  const { settings } = useStore();
  return (
    <footer className="bg-noir text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-xl font-semibold tracking-[0.35em]">NOIR<span className="text-champagne"> MOTORS</span></p>
          <p className="mt-5 max-w-md leading-8 text-white/55">منصة سيارات فاخرة تجمع البيع والتأجير وقطع الغيار في تجربة واحدة بمعايير تليق بك.</p>
          <a href={whatsappUrl(settings.whatsappNumber, generalMessage())} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6"><MessageCircle size={18} /> تواصل عبر واتساب</a>
        </div>
        <div>
          <p className="eyebrow mb-4">روابط</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            {NAV_LINKS.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-champagne">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">تواصل</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li dir="ltr" className="text-end">{settings.phone}</li>
            <li dir="ltr" className="text-end">{settings.email}</li>
            <li>{settings.address}</li>
            <li><Link href="/admin" className="text-white/40 hover:text-champagne">لوحة الإدارة (تجريبية)</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">© {new Date().getFullYear()} Yehia Dev — موقع تجريبي، البيانات والصور لأغراض العرض.</div>
    </footer>
  );
}
