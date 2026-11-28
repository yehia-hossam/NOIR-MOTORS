import type { Metadata } from "next";
import CheckoutView from "@/components/CheckoutView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "إتمام الطلب", robots: { index: false } };

export default function CheckoutPage() {
  return (<><PageHeader eyebrow="الطلب" title="إتمام طلب قطع الغيار" text="لا يوجد دفع إلكتروني: نؤكد الطلب والسعر النهائي معك مباشرة." /><CheckoutView /></>);
}
