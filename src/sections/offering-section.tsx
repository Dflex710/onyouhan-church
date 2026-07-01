import { OfferingCard } from "@/components/offering/offering-card";
import { Reveal } from "@/components/common/reveal";
import { offeringCards } from "@/lib/site-data";

export function OfferingSection() {
  return (
    <section id="offering" className="bg-background py-20 md:py-32">
      <div className="container-1280">
        <Reveal className="max-w-2xl">
          <p className="text-primary text-sm font-bold tracking-[0.24em]">
            OFFERING
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">헌금 안내</h2>
          <p className="text-muted-foreground mt-5 leading-8">
            여러분의 정성 어린 헌금은
            <br />
            예배와 다음세대,
            <br />
            선교와 지역사회 섬김을 위해
            <br />
            소중하게 사용됩니다.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3 md:gap-8">
          {offeringCards.map((card, index) => (
            <Reveal key={card.title} delay={0.08 + index * 0.08}>
              <OfferingCard card={card} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
