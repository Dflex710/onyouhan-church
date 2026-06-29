import { WelcomeContent } from "@/components/welcome/welcome-content";
import { WelcomeImage } from "@/components/welcome/welcome-image";

export function WelcomeSection() {
  return (
    <section id="welcome" className="bg-white py-20 md:py-32">
      <div className="container-1280 grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <div className="order-2 md:order-1">
          <WelcomeContent />
        </div>
        <div className="order-1 md:order-2">
          <WelcomeImage />
        </div>
      </div>
    </section>
  );
}
