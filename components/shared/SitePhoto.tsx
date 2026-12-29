import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

type SitePhotoProps = {
  src: string;
  alt: string;
  className?: string;
  preload?: boolean;
};

// A still photo with the site's large curved corner. Set its height or aspect
// ratio with className.
export function SitePhoto({ src, alt, className = "", preload }: SitePhotoProps) {
  return (
    <Reveal
      isOnLoad={preload}
      className={`relative overflow-hidden rounded-lg rounded-tr-[5rem] lg:rounded-tr-[8rem] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        preload={preload}
        className="object-cover"
      />
    </Reveal>
  );
}
