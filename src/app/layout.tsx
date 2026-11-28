import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { DataProvider } from "@/lib/store";
import "./globals.css";

const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["300", "400", "500", "600"], variable: "--font-plex", display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "NOIR MOTORS | سيارات فاخرة للبيع والتأجير وقطع الغيار", template: "%s | NOIR MOTORS" },
  description: "منصة NOIR MOTORS للسيارات الفاخرة: بيع وتأجير سيارات رياضية وسوبركار وكلاسيكية وSUV فاخرة، مع قطع غيار أصلية.",
  openGraph: { type: "website", siteName: "NOIR MOTORS", locale: "ar_AR", title: "NOIR MOTORS", description: "السيارات التي تستحق أن تُروى." },
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = { themeColor: "#101010", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plex.variable}>
      <body className="font-sans antialiased">
        <DataProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </DataProvider>
      </body>
    </html>
  );
}
