import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GROUP_BRANDS } from "@/constants/company";

export function GroupBrands() {
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
        <SectionHeading
          title="Our group brands"
          description="Three specialist brands work alongside Spotless Facilities."
        />
        <ul className="grid gap-12 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-input/50">
          {GROUP_BRANDS.map((brand, index) => (
            <Reveal
              as="li"
              order={index}
              key={brand.name}
              className="lg:px-10 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="text-3xl tracking-tight text-primary lg:text-4xl">{brand.name}</h3>
              <p className="mt-2 text-lg">{brand.focus}</p>
              <ul className="mt-6">
                {brand.services.map((service) => (
                  <li key={service} className="border-t py-3 text-muted-foreground">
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
