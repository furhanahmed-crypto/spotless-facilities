import { FloorPlanBackdrop } from "@/components/backdrops/FloorPlanBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SitePhoto } from "@/components/shared/SitePhoto";

type PageHeaderProps = {
  title: string;
  description: string;
  photo?: string;
  photoAlt?: string;
  breadcrumb?: React.ReactNode;
};

// Navy opening of every inner page. Holds the page's only h1.
export function PageHeader({
  title,
  description,
  photo,
  photoAlt = "",
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-clip bg-brand-navy text-white">
      <FloorPlanBackdrop className="text-white opacity-10" />
      <div
        className={`mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 lg:gap-16 lg:px-8 lg:py-20 ${photo ? "lg:grid-cols-2" : ""}`}
      >
        <Reveal isOnLoad className="max-w-3xl">
          {breadcrumb}
          <h1 className="text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-white/85">
            {description}
          </p>
        </Reveal>
        {photo && (
          <SitePhoto src={photo} alt={photoAlt} preload className="h-60 sm:h-96 lg:h-[26rem]" />
        )}
      </div>
    </section>
  );
}
