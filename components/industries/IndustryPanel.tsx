import { SuggestedServices } from "@/components/industries/SuggestedServices";
import { Reveal } from "@/components/motion/Reveal";
import type { Industry } from "@/constants/industries";

// Compact panel for an industry without a photo.
export function IndustryPanel({ industry }: { industry: Industry }) {
  const Icon = industry.icon;

  return (
    <li id={industry.slug} className="scroll-mt-6">
      <Reveal className="flex h-full flex-col rounded-lg rounded-tr-[3rem] border bg-card p-6 lg:p-8">
        <div className="flex items-center gap-4 pr-6">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
            <Icon className="size-6" aria-hidden />
          </span>
          <h3 className="text-2xl lg:text-3xl">{industry.name}</h3>
        </div>
        <p className="mt-4 mb-6 text-lg leading-relaxed text-muted-foreground">
          {industry.places.join(", ")}
        </p>
        <div className="mt-auto border-t pt-6">
          <SuggestedServices industrySlug={industry.slug} />
        </div>
      </Reveal>
    </li>
  );
}
