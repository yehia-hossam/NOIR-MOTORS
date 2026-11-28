import type { Metadata } from "next";
import PartsExplorer from "@/components/PartsExplorer";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "قطع غيار السيارات الفاخرة", description: "قطع غيار أصلية وعالية الجودة: فرامل، فلاتر، إطارات، بطاريات، تعليق وإكسسوارات.", openGraph: { title: "قطع الغيار | NOIR MOTORS" } };

export default function PartsPage() {
  return (
    <>
      <PageHeader eyebrow="قطع الغيار" title="كل ما تحتاجه سيارتك" text="ابحث برقم القطعة أو السيارة، وأضف إلى السلة بسهولة." />
      <PartsExplorer />
    </>
  );
}
