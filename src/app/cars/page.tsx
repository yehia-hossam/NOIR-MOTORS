import type { Metadata } from "next";
import CarsExplorer from "@/components/CarsExplorer";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "السيارات الفاخرة", description: "تصفح السيارات الفاخرة والرياضية والكلاسيكية للبيع مع بحث وفلاتر متقدمة.", openGraph: { title: "السيارات الفاخرة | NOIR MOTORS" } };

export default function CarsPage() {
  return (
    <>
      <PageHeader eyebrow="المعرض" title="مجموعة سيارات منتقاة بعناية" text="ابحث وفلتر حسب الماركة والسعر والسنة والحالة." />
      <CarsExplorer mode="all" />
    </>
  );
}
