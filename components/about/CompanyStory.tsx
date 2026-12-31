import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SitePhoto } from "@/components/shared/SitePhoto";

export function CompanyStory() {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <Reveal>
          <h2 className="text-4xl leading-tight tracking-tight text-balance lg:text-5xl">
            One company for the daily work a building needs
          </h2>
          <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Spotless was founded in 2010. We bring ten facility services together, from
              housekeeping and security to mechanical and electrical maintenance, landscaping and
              payroll.
            </p>
            <p>
              More than 100 clients work with us across Telangana and Andhra Pradesh. Our teams
              serve offices, hospitals, schools, factories, homes and public buildings. Each
              contract begins with a site survey, and a dedicated team manages the handover.
            </p>
            <p>
              After that, daily work follows standard operating procedures, backed by in-house
              training.
            </p>
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
            >
              See the ten services
            </Link>
            <Link
              href="/industries"
              className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
            >
              Industries we serve
            </Link>
          </p>
        </Reveal>
        <SitePhoto
          src="/photos/open-office.jpg"
          alt="Bright, tidy open-plan office"
          className="h-64 sm:h-96 lg:h-[34rem]"
        />
      </div>
    </section>
  );
}
