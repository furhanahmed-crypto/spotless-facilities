import Image from "next/image";
import { BRAND } from "@/brand_manifest";

export function BrandLogo() {
  const { logo } = BRAND;

  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      sizes="180px"
      loading="eager"
      className="h-auto w-36 sm:w-44"
    />
  );
}
