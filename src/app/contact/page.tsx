import type { Metadata } from "next";
import ContactInfo from "@/components/ContactInfo";
import { ContactForm } from "@/components/forms";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "تواصل معنا", description: "تواصل مع فريق NOIR MOTORS عبر النموذج أو واتساب.", openGraph: { title: "تواصل معنا | NOIR MOTORS" } };

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="تواصل" title="يسعدنا سماعك" text="اكتب لنا أو راسلنا عبر واتساب." />
      <section className="container-x grid gap-10 py-16 md:grid-cols-2">
        <div className="bg-white p-6 md:p-8"><ContactForm /></div>
        <ContactInfo />
      </section>
    </>
  );
}
