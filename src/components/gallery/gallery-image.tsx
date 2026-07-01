import Image from "next/image";
import { cn } from "@/lib/utils";

type GalleryImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function GalleryImage({
  src,
  alt,
  sizes,
  priority,
  className,
}: GalleryImageProps) {
  return (
    <div
      className={cn(
        "group relative aspect-square overflow-hidden rounded-2xl shadow-[0_16px_36px_rgba(20,30,45,0.1)]",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-black/15" />
    </div>
  );
}
