"use client";

import { MessageCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

export default function ContactInfo() {
  const { settings } = useStore();
  return (
    <div className="space-y-6">
      <div><p className="eyebrow">الهاتف</p><p dir="ltr" className="mt-2 text-start text-xl">{settings.phone}</p></div>
      <div><p className="eyebrow">البريد</p><p dir="ltr" className="mt-2 text-start text-xl">{settings.email}</p></div>
      <div><p className="eyebrow">العنوان</p><p className="mt-2 text-lg">{settings.address}</p></div>
      <a href={whatsappUrl(settings.whatsappNumber, generalMessage())} target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageCircle size={18} /> محادثة واتساب</a>
      <p className="text-xs text-muted">الرقم الحالي placeholder. عدّله من الإدارة ← الإعدادات.</p>
    </div>
  );
}
