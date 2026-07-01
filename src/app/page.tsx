import { GallerySection } from "@/sections/gallery-section";
import { HeroSection } from "@/sections/hero-section";
import { LocationSection } from "@/sections/location-section";
import { NextGenerationSection } from "@/sections/next-generation-section";
import { OfferingSection } from "@/sections/offering-section";
import { WelcomeSection } from "@/sections/welcome-section";
import { WorshipSection } from "@/sections/worship-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <WorshipSection />
      <NextGenerationSection />
      <LocationSection />
      <GallerySection />
      <OfferingSection />
    </>
  );
}
