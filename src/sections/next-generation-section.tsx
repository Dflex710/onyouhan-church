import { NextGenerationContent } from "@/components/next-generation/next-generation-content";
import { NextGenerationImage } from "@/components/next-generation/next-generation-image";

export function NextGenerationSection() {
  return (
    <section id="next-generation" className="bg-white py-20 md:py-32">
      <div className="container-1280 grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <div className="order-2 md:order-1">
          <NextGenerationContent />
        </div>
        <div className="order-1 md:order-2">
          <NextGenerationImage />
        </div>
      </div>
    </section>
  );
}
