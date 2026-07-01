import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/common/reveal";
import { Button } from "@/components/ui/button";
import { churchInfo } from "@/lib/site-data";

const naverMapUrl = `https://map.naver.com/p/search/${encodeURIComponent(churchInfo.address)}`;
const kakaoMapUrl = `https://map.kakao.com/?q=${encodeURIComponent(churchInfo.address)}`;

export function LocationSection() {
  return (
    <section id="location" className="bg-background py-20 md:py-32">
      <div className="container-1280 grid gap-8 md:grid-cols-[1fr_1fr] md:items-stretch">
        <Reveal>
          <p className="text-primary text-sm font-bold tracking-[0.24em]">
            LOCATION
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">오시는 길</h2>
          <p className="text-muted-foreground mt-5 leading-8">
            예배 시간에 함께 만나기를 기다립니다.
          </p>

          <div className="text-muted-foreground mt-8 space-y-4">
            <p className="flex gap-3">
              <MapPin className="text-primary mt-1 shrink-0" size={22} />
              <span>{churchInfo.address}</span>
            </p>
            <p className="flex gap-3">
              <Phone className="text-primary mt-1 shrink-0" size={22} />
              <span>{churchInfo.phone}</span>
            </p>
            <p className="flex gap-3">
              <Mail className="text-primary mt-1 shrink-0" size={22} />
              <span>{churchInfo.email}</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/images/location-roadview.jpg"
                alt="온유한 교회 로드뷰 전경"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="text-muted-foreground mt-2 text-xs">교회 전경</p>

            <p className="text-muted-foreground mt-6 text-sm">
              {churchInfo.address}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <Link
                  href={naverMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  네이버 지도에서 길찾기
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link
                  href={kakaoMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  카카오맵에서 길찾기
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
