import { Check } from "lucide-react";
import { SkylineBackdrop } from "@/components/backdrops/SkylineBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GROUP_BRANDS } from "@/constants/company";

export function GroupBrands() {
  return (
    <section className="relative isolate overflow-clip bg-muted">
      <SkylineBackdrop />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="Our group brands"
          description="Three specialist brands work alongside Spotless Facilities."
        />
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {GROUP_BRANDS.map((brand, index) => (
            <Reveal
              as="li"
              order={index % 3}
              key={brand.name}
              className="rounded-lg border bg-card p-6 lg:p-8"
            >
              <h3 className="text-3xl text-primary">{brand.name}</h3>
              <p className="mt-2 text-lg">{brand.focus}</p>
              <ul className="mt-6 space-y-3 border-t pt-6">
                {brand.services.map((service) => (
                  <li key={service} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                    {service}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
