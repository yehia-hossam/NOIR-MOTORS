import type { Metadata } from "next";
import CarsExplorer from "@/components/CarsExplorer";
import { RentForm } from "@/components/forms";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "تأجير السيارات الفاخرة", description: "استأجر أفخم السيارات يوميًا أو أسبوعيًا أو شهريًا مع خدمة توصيل واستلام.", openGraph: { title: "تأجير السيارات الفاخرة | NOIR MOTORS" } };

export default function RentPage() {
  return (
    <>
      <PageHeader eyebrow="التأجير" title="أسطول فاخر بعقود مرنة" text="أسعار يومية وأسبوعية وشهرية، مع خدمة توصيل واستلام." />
      <CarsExplorer mode="rent" />
      <section className="bg-sand py-16" id="request">
        <div className="container-x max-w-3xl">
          <h2 className="mb-8 text-3xl font-light">اطلب تأجير سيارة</h2>
          <div className="bg-white p-6 md:p-8"><RentForm /></div>
        </div>
      </section>
    </>
  );
}
