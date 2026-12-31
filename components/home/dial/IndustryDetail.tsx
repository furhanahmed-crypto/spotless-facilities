import Link from "next/link";
import { SuggestedServices } from "@/components/shared/SuggestedServices";
import type { Industry } from "@/constants/industries";

export function IndustryDetail({ industry }: { industry: Industry }) {
  return (
    <>
      <h3 className="text-3xl tracking-tight text-primary lg:text-4xl">
        <Link href={`/industries#${industry.slug}`} className="underline-offset-8 hover:underline">
          {industry.name}
        </Link>
      </h3>
      <p className="mt-2 text-muted-foreground">{industry.places.join(", ")}</p>
      <p className="mt-4 text-lg leading-relaxed text-pretty">{industry.summary}</p>
      <SuggestedServices industrySlug={industry.slug} />
    </>
  );
}
