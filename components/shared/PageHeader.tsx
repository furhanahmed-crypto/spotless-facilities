import Image from "next/image";
import { FloorPlanBackdrop } from "@/components/backdrops/FloorPlanBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./Swoosh.module.css";

type PageHeaderProps = {
  title: string;
  description: string;
  photo?: string;
  photoAlt?: string;
  visual?: React.ReactNode; // a drawing in place of the photo
  breadcrumb?: React.ReactNode;
};

// Navy opening of every inner page. Holds the page's only h1. The picture sits in the
// same curve as the Home film.
export function PageHeader({
  title,
  description,
  photo,
  photoAlt = "",
  visual,
  breadcrumb,
}: PageHeaderProps) {
  const hasPicture = Boolean(photo || visual);

  return (
    <section
      className={`relative isolate flex flex-col overflow-clip bg-brand-navy text-white lg:justify-center ${hasPicture ? "lg:min-h-[32rem]" : ""}`}
    >
      {hasPicture ? (
        <div className="relative h-60 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[50%] lg:h-auto">
          <div className={`absolute inset-0 bg-brand-green ${styles.swoosh}`} aria-hidden />
          <div className={`absolute inset-0 overflow-hidden bg-brand-navy ${styles.film}`}>
            {photo && (
              <Image
                src={photo}
                alt={photoAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                preload
                className="object-cover"
              />
            )}
            {visual}
          </div>
        </div>
      ) : (
        <FloorPlanBackdrop className="text-white opacity-10" />
      )}
      <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <Reveal isOnLoad className={hasPicture ? "lg:max-w-[46%]" : "max-w-3xl"}>
          {breadcrumb}
          <h1 className="text-4xl leading-[1.1] tracking-tight text-balance sm:text-5xl xl:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty text-white/85">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
