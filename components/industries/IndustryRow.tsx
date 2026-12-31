import { IndustryDrawing } from "@/components/drawings/IndustryDrawing";
import { Reveal } from "@/components/motion/Reveal";
import { SitePhoto } from "@/components/shared/SitePhoto";
import { SuggestedServices } from "@/components/shared/SuggestedServices";
import type { Industry } from "@/constants/industries";

// A sector with its photo, or a drawing when there is none. Every second row is mirrored.
export function IndustryRow({ industry }: { industry: Industry }) {
  return (
    <li
      id={industry.slug}
      className="group/row grid scroll-mt-6 items-center gap-6 lg:grid-cols-2 lg:gap-20"
    >
      {industry.photo ? (
        <SitePhoto
          src={industry.photo}
          alt={industry.photoAlt ?? ""}
          className="aspect-3/2 w-full lg:group-even/row:order-last"
        />
      ) : (
        <Reveal className="flex aspect-3/2 items-end justify-center overflow-hidden rounded-lg rounded-tr-[5rem] bg-accent text-primary lg:rounded-tr-[8rem] lg:group-even/row:order-last">
          <IndustryDrawing slug={industry.slug} className="h-[88%]" />
        </Reveal>
      )}
      <Reveal>
        <h3 className="text-3xl tracking-tight text-primary lg:text-4xl">{industry.name}</h3>
        <p className="mt-2 text-muted-foreground">{industry.places.join(", ")}</p>
        <p className="mt-4 text-lg leading-relaxed text-pretty">{industry.summary}</p>
        <SuggestedServices industrySlug={industry.slug} />
      </Reveal>
    </li>
  );
}
