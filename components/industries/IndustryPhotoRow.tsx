import { SuggestedServices } from "@/components/industries/SuggestedServices";
import { Reveal } from "@/components/motion/Reveal";
import { SitePhoto } from "@/components/shared/SitePhoto";
import type { Industry } from "@/constants/industries";

// Large row for an industry with a photo. Every second row puts the photo on the right.
export function IndustryPhotoRow({ industry }: { industry: Industry }) {
  return (
    <li
      id={industry.slug}
      className="group grid scroll-mt-6 items-center gap-6 lg:grid-cols-2 lg:gap-16"
    >
      {industry.photo && (
        <SitePhoto
          src={industry.photo}
          alt={industry.photoAlt ?? ""}
          className="aspect-3/2 w-full lg:group-even:order-last"
        />
      )}
      <Reveal>
        <h3 className="text-3xl lg:text-5xl">{industry.name}</h3>
        <p className="mt-3 mb-6 text-lg leading-relaxed text-muted-foreground lg:mt-4 lg:mb-8 lg:text-xl">
          {industry.places.join(", ")}
        </p>
        <SuggestedServices industrySlug={industry.slug} />
      </Reveal>
    </li>
  );
}
