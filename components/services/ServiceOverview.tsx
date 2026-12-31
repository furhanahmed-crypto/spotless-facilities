import { Reveal } from "@/components/motion/Reveal";
import { SitePhoto } from "@/components/shared/SitePhoto";
import type { ServiceDetail } from "@/constants/service-details";
import type { Service } from "@/constants/services";

type ServiceOverviewProps = { service: Service; detail: ServiceDetail };

export function ServiceOverview({ service, detail }: ServiceOverviewProps) {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <h2 className="text-4xl leading-tight tracking-tight text-balance lg:text-5xl">
            {service.name} for working sites
          </h2>
          {detail.overview.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Reveal>
        <SitePhoto src={service.photo} alt={service.photoAlt} className="h-64 sm:h-96 lg:h-[30rem]" />
      </div>
    </section>
  );
}
