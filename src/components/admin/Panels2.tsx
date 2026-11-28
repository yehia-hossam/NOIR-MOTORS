"use client";

import { Trash2, X } from "lucide-react";
import { useState } from "react";
import { CAR_CATEGORY_LABEL, INQUIRY_TYPE_LABEL, PART_CATEGORY_LABEL, STATUS_LABEL } from "@/lib/constants";
import { useStore } from "@/lib/store";
import type { Inquiry, InquiryStatus, InquiryType, Settings } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/utils";
import { Field, SuccessNote } from "../ui";

export function OverviewPanel({ go }: { go: (tab: string) => void }) {
  const { cars, parts, inquiries, settings } = useStore();
  const open = inquiries.filter((i) => i.status === "new").length;
  const stats = [
    ["السيارات", cars.length, "cars"], ["للبيع", cars.filter((c) => c.forSale && c.available).length, "cars"], ["للإيجار", cars.filter((c) => c.forRent && c.available).length, "cars"],
    ["قطع الغيار", parts.length, "parts"], ["استفسارات جديدة", open, "vehicle"], ["قيمة المخزون", formatPrice(cars.filter((c) => c.forSale).reduce((a, c) => a + c.price, 0), settings.currency), "cars"],
  ] as const;
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map(([l, v, t]) => <button key={l} onClick={() => go(t)} className="bg-white p-6 text-start transition hover:shadow-lg"><p className="text-xs text-muted">{l}</p><p className="mt-2 text-2xl font-light">{v}</p></button>)}
      </div>
      <h2 className="mb-3 mt-10 text-lg font-medium">آخر الاستفسارات</h2>
      <ul className="divide-y divide-noir/10 bg-white">
        {inquiries.slice(0, 6).map((i) => <li key={i.id} className="flex flex-wrap justify-between gap-2 p-4 text-sm"><span>{i.name} — {i.subject}</span><span className="text-muted">{INQUIRY_TYPE_LABEL[i.type]} · {STATUS_LABEL[i.status]}</span></li>)}
      </ul>
    </div>
  );
}

export function InquiriesPanel({ types }: { types: InquiryType[] }) {
  const { inquiries, setInquiryStatus, deleteInquiry } = useStore();
  const [open, setOpen] = useState<Inquiry | null>(null);
  const [filter, setFilter] = useState<"" | InquiryStatus>("");
  const list = inquiries.filter((i) => types.includes(i.type) && (!filter || i.status === filter));
  const current = open ? inquiries.find((i) => i.id === open.id) ?? null : null;

  const StatusSelect = ({ i }: { i: Inquiry }) => (
    <select aria-label="الحالة" className="input !w-auto !py-1.5" value={i.status} onChange={(e) => void setInquiryStatus(i.id, e.target.value as InquiryStatus)}>
      {Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );
  return (
    <div>
      <div className="mb-5"><select aria-label="تصفية الحالة" className="input w-auto" value={filter} onChange={(e) => setFilter(e.target.value as "" | InquiryStatus)}><option value="">كل الحالات</option>{Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
      {list.length === 0 ? <p className="bg-white p-10 text-center text-muted">لا توجد سجلات.</p> : (
        <ul className="space-y-3">
          {list.map((i) => (
            <li key={i.id} className="flex flex-wrap items-center gap-3 bg-white p-4">
              <button className="min-w-0 flex-1 text-start" onClick={() => setOpen(i)}>
                <p className="truncate font-medium">{i.name} — {i.subject}</p>
                <p className="text-xs text-muted">{INQUIRY_TYPE_LABEL[i.type]} · {formatDate(i.createdAt)}</p>
              </button>
              <StatusSelect i={i} />
              <button aria-label="حذف" className="p-2 hover:text-red-600" onClick={() => window.confirm("حذف هذا السجل؟") && void deleteInquiry(i.id)}><Trash2 size={16} /></button>
            </li>
          ))}
        </ul>
      )}
      {current && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/60 p-4" role="dialog" aria-modal="true" aria-label="تفاصيل الاستفسار">
          <div className="my-8 w-full max-w-lg bg-ivory p-6">
            <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-medium">{current.subject}</h2><button aria-label="إغلاق" onClick={() => setOpen(null)}><X size={22} /></button></div>
            <dl className="space-y-3 text-sm">
              <div><dt className="text-xs text-muted">الاسم</dt><dd>{current.name}</dd></div>
              <div><dt className="text-xs text-muted">الهاتف</dt><dd dir="ltr" className="text-start">{current.phone}</dd></div>
              <div><dt className="text-xs text-muted">النوع / التاريخ</dt><dd>{INQUIRY_TYPE_LABEL[current.type]} · {formatDate(current.createdAt)}</dd></div>
              {current.message && <div><dt className="text-xs text-muted">الرسالة</dt><dd className="leading-7">{current.message}</dd></div>}
              {Object.entries(current.payload).map(([k, v]) => <div key={k}><dt className="text-xs text-muted">{k}</dt><dd>{v}</dd></div>)}
              <div><dt className="mb-1 text-xs text-muted">الحالة</dt><dd><StatusSelect i={current} /></dd></div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}

export function CategoriesPanel() {
  const { cars, parts } = useStore();
  const row = (l: string, n: number) => <li key={l} className="flex justify-between p-4 text-sm"><span>{l}</span><span className="text-muted">{n}</span></li>;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div><h2 className="mb-3 font-medium">فئات السيارات</h2><ul className="divide-y divide-noir/10 bg-white">{Object.entries(CAR_CATEGORY_LABEL).map(([k, l]) => row(l, cars.filter((c) => c.category === k).length))}</ul></div>
      <div><h2 className="mb-3 font-medium">فئات القطع</h2><ul className="divide-y divide-noir/10 bg-white">{Object.entries(PART_CATEGORY_LABEL).map(([k, l]) => row(l, parts.filter((p) => p.category === k).length))}</ul></div>
      <p className="text-xs text-muted md:col-span-2">الفئات ثابتة في الكود (src/lib/constants.ts) في هذه النسخة التجريبية؛ تُعيَّن الفئة لكل عنصر من نموذج التعديل.</p>
    </div>
  );
}

export function SettingsPanel({ onReset }: { onReset: () => void }) {
  const { settings, saveSettings } = useStore();
  const [s, setS] = useState<Settings>(settings);
  const [saved, setSaved] = useState(false);
  const f = (k: keyof Settings, label: string, dir?: "ltr") => <Field label={label}><input dir={dir} className="input" value={s[k]} onChange={(e) => { setS({ ...s, [k]: e.target.value }); setSaved(false); }} /></Field>;
  return (
    <div className="max-w-xl space-y-4">
      {f("siteName", "اسم الموقع")}{f("whatsappNumber", "رقم واتساب (أرقام مع رمز الدولة، بدون +)", "ltr")}{f("phone", "الهاتف", "ltr")}{f("email", "البريد", "ltr")}{f("address", "العنوان")}{f("currency", "رمز العملة")}
      <div className="flex gap-3"><button className="btn-dark" onClick={async () => { await saveSettings(s); setSaved(true); }}>حفظ الإعدادات</button>
        <button className="btn-ghost" onClick={() => window.confirm("سيتم حذف كل البيانات المحلية وإرجاع البيانات الأولية. متابعة؟") && onReset()}>إعادة ضبط البيانات التجريبية</button></div>
      {saved && <SuccessNote>تم حفظ الإعدادات.</SuccessNote>}
    </div>
  );
}
