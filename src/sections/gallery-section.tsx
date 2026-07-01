import { GalleryImage } from "@/components/gallery/gallery-image";
import { Reveal } from "@/components/common/reveal";
import { galleryPhotos } from "@/lib/site-data";

export function GallerySection() {
  const [large, ...small] = galleryPhotos;

  return (
    <section id="gallery" className="bg-white py-20 md:py-32">
      <div className="container-1280">
        <Reveal className="max-w-2xl">
          <p className="text-primary text-sm font-bold tracking-[0.24em]">
            GALLERY
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            온유한 교회의 이야기
          </h2>
          <p className="text-muted-foreground mt-5 leading-8">
            예배와 교제,
            <br />
            그리고 함께 웃는 순간들을 사진으로 소개합니다.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:grid-rows-2">
          <Reveal className="col-span-2 md:col-span-2 md:row-span-2">
            <GalleryImage
              src={large.src}
              alt={large.alt}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[16/10] md:aspect-auto md:h-full"
            />
          </Reveal>

          {small.map((photo, index) => (
            <Reveal key={photo.src} delay={0.08 + index * 0.08}>
              <GalleryImage
                src={photo.src}
                alt={photo.alt}
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
