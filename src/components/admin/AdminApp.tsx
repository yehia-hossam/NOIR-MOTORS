"use client";

import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { DEMO_ADMIN } from "@/lib/constants";
import { readSession, resetAllStores, writeSession } from "@/lib/data/local-storage";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { CarsPanel, PartsPanel } from "./Panels";
import { CategoriesPanel, InquiriesPanel, OverviewPanel, SettingsPanel } from "./Panels2";

const TABS = [
  ["overview", "نظرة عامة"], ["cars", "السيارات"], ["parts", "قطع الغيار"], ["vehicle", "استفسارات السيارات"],
  ["rental", "طلبات التأجير"], ["sell", "طلبات البيع"], ["contact", "رسائل التواصل"], ["orders", "الطلبات"],
  ["categories", "الفئات"], ["settings", "الإعدادات"],
] as const;
type Tab = (typeof TABS)[number][0];

/** DEMO ONLY: sessionStorage flag, NOT real authentication. Anyone can bypass it from the browser console. */
export default function AdminApp() {
  const { reload } = useStore();
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => { setAuthed(readSession("admin") === "1"); setChecked(true); }, []);

  if (!checked) return <div className="min-h-screen" />;

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-noir px-5 pb-10 pt-32 text-white">
        <form className="w-full max-w-md space-y-4 border border-white/10 bg-white/5 p-8 backdrop-blur" onSubmit={(e) => {
          e.preventDefault();
          if (email.trim() === DEMO_ADMIN.email && pw === DEMO_ADMIN.password) { writeSession("admin", "1"); setAuthed(true); setErr(""); } else setErr("بيانات الدخول غير صحيحة.");
        }}>
          <p className="eyebrow">NOIR MOTORS</p>
          <h1 className="text-2xl font-light">دخول الإدارة (تجريبي)</h1>
          <p className="text-xs leading-6 text-white/50">هذا الدخول للعرض فقط وليس آمنًا. لا تستخدمه في الإنتاج.<br />البريد: <span dir="ltr">{DEMO_ADMIN.email}</span> — كلمة المرور: <span dir="ltr">{DEMO_ADMIN.password}</span></p>
          <div><label className="label text-white/60">البريد</label><input dir="ltr" className="input text-noir" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></div>
          <div><label className="label text-white/60">كلمة المرور</label><input dir="ltr" type="password" className="input text-noir" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" /></div>
          {err && <p role="alert" className="text-sm text-red-400">{err}</p>}
          <button className="btn-primary w-full">دخول</button>
        </form>
      </div>
    );
  }

  const inq = (t: string) => <InquiriesPanel types={t === "vehicle" ? ["car"] : t === "rental" ? ["rental"] : t === "sell" ? ["sell"] : t === "contact" ? ["contact", "part"] : ["order"]} />;

  return (
    <div className="min-h-screen bg-ivory pt-24">
      <div className="container-x py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-light">لوحة الإدارة <span className="text-xs text-muted">(عرض تجريبي)</span></h1>
          <button className="btn-ghost !py-2" onClick={() => { writeSession("admin", null); setAuthed(false); }}><LogOut size={16} /> خروج</button>
        </div>
        <div className="mb-8 flex gap-1 overflow-x-auto border-b border-noir/10" role="tablist">
          {TABS.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("shrink-0 border-b-2 px-4 py-3 text-sm transition", tab === k ? "border-champagne text-noir" : "border-transparent text-muted hover:text-noir")}>{l}</button>
          ))}
        </div>
        {tab === "overview" && <OverviewPanel go={(t) => setTab(t as Tab)} />}
        {tab === "cars" && <CarsPanel />}
        {tab === "parts" && <PartsPanel />}
        {(tab === "vehicle" || tab === "rental" || tab === "sell" || tab === "contact" || tab === "orders") && inq(tab)}
        {tab === "categories" && <CategoriesPanel />}
        {tab === "settings" && <SettingsPanel onReset={() => { resetAllStores(); void reload(); }} />}
      </div>
    </div>
  );
}
