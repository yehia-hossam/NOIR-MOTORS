import Hero from "@/components/Hero";
import HotspotScene from "@/components/HotspotScene";
import { BrandStory, CtaSection, FeaturedCars, LatestInventory, PartsShowcase, RentalShowcase, ServicesSection, WhyUs } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCars />
      <LatestInventory />
      <RentalShowcase />
      <HotspotScene />
      <ServicesSection />
      <PartsShowcase />
      <BrandStory />
      <WhyUs />
      <CtaSection />
    </>
  );
}
