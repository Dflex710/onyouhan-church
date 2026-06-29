import { WorshipContent } from "@/components/worship/worship-content";
import { WorshipImage } from "@/components/worship/worship-image";

export function WorshipSection() {
  return (
    <section id="worship" className="bg-background py-20 md:py-32">
      <div className="container-1280 grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <div className="order-1">
          <WorshipImage />
        </div>
        <div className="order-2">
          <WorshipContent />
        </div>
      </div>
    </section>
  );
}
