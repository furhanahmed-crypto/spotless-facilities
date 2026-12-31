import { ContractComparison } from "@/components/home/contract/ContractComparison";
import { Reveal } from "@/components/motion/Reveal";
import { REASONS } from "@/constants/company";

export function WhySpotless() {
  return (
    <section className="bg-muted">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-8 lg:py-28">
        <div>
          <Reveal>
            <h2 className="text-4xl leading-tight tracking-tight text-balance lg:text-5xl">
              Why companies choose Spotless
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
              Trained people, clear agreements and a dedicated team for every handover.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {REASONS.map((reason, index) => (
              <Reveal as="li" order={index % 2} key={reason.title}>
                <h3 className="text-lg leading-snug">{reason.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{reason.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal>
          <ContractComparison />
        </Reveal>
      </div>
    </section>
  );
}
