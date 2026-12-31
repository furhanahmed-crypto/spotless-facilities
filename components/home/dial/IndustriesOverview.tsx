import { IndustryShowcase } from "@/components/home/dial/IndustryShowcase";

export function IndustriesOverview() {
  return (
    <section className="overflow-clip">
      <IndustryShowcase>
        <h2 className="text-4xl leading-tight tracking-tight text-balance lg:text-5xl">
          Sectors we work in
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          A hospital, a school and a factory need different routines. Turn the dial to yours.
        </p>
      </IndustryShowcase>
    </section>
  );
}
