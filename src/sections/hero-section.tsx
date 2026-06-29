import { HeroBackground } from "@/components/hero/hero-background";
import { HeroContent } from "@/components/hero/hero-content";
import { ScrollIndicator } from "@/components/hero/scroll-indicator";

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-screen items-center overflow-hidden"
    >
      <HeroBackground />
      <div className="container-1280 relative z-10 flex min-h-screen items-center justify-center px-0 py-28 text-center">
        <HeroContent />
      </div>
      <ScrollIndicator />
    </section>
  );
}
