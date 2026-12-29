import Image from "next/image";
import Link from "next/link";
import { IndustryDrawing } from "@/components/home/IndustryDrawing";
import { Reveal } from "@/components/motion/Reveal";
import type { Industry } from "@/constants/industries";

// Sectors without a photo get a blueprint drawing in the same frame.
export function IndustryCard({ industry, order }: { industry: Industry; order: number }) {
  return (
    <Reveal as="li" order={order}>
      <Link href={`/industries#${industry.slug}`} className="group block">
        <div className="relative aspect-square overflow-hidden rounded-lg rounded-tr-[3rem] bg-brand-blue text-white sm:aspect-4/3 lg:rounded-tr-[4rem]">
          {industry.photo ? (
            <Image
              src={industry.photo}
              alt={industry.photoAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          ) : (
            <IndustryDrawing slug={industry.slug} />
          )}
        </div>
        <h3 className="mt-4 text-xl underline-offset-4 group-hover:text-primary group-hover:underline sm:text-2xl">
          {industry.name}
        </h3>
        <ul className="mt-1 text-muted-foreground">
          {industry.places.map((place) => (
            <li key={place}>{place}</li>
          ))}
        </ul>
      </Link>
    </Reveal>
  );
}
