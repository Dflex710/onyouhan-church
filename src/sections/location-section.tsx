import { MapPinned } from "lucide-react";
import { Reveal } from "@/components/common/reveal";

export function LocationSection() {
  return (
    <section id="location" className="bg-background py-16 md:py-24">
      <div className="container-1280 grid gap-8 md:grid-cols-[1fr_1fr] md:items-stretch">
        <Reveal>
          <p className="text-primary text-sm font-bold">오시는 길</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            온유한 교회에서 만나요
          </h2>
          <p className="text-muted-foreground mt-8">
            주소 정보를 준비 중입니다.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="flex min-h-72 items-center justify-center rounded-lg border bg-white p-6 text-center">
            <div>
              <MapPinned className="text-primary mx-auto" size={42} />
              <p className="mt-4 text-lg font-bold">지도 영역</p>
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                실제 주소가 확정되면 카카오맵 또는 네이버 지도 임베드를 연결할
                수 있습니다.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
