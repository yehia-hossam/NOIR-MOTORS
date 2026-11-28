import type { Metadata } from "next";
import FavoritesView from "@/components/FavoritesView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "المفضلة", robots: { index: false } };

export default function FavoritesPage() {
  return (<><PageHeader eyebrow="المفضلة" title="سياراتك المحفوظة" /><FavoritesView /></>);
}
