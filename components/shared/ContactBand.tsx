import { Phone } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import { SkylineBackdrop } from "@/components/backdrops/SkylineBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/shared/ButtonLink";

// Closing call to action on every page except Contact.
export function ContactBand() {
  const [phone] = BRAND.contact.phones;

  return (
    <section className="relative isolate overflow-clip bg-brand-blue text-white">
      <SkylineBackdrop className="text-white opacity-20" />
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-36">
        <Reveal className="max-w-2xl space-y-4">
          <h2 className="text-4xl sm:text-5xl text-balance lg:text-7xl">Tell us about your site</h2>
          <p className="text-lg text-pretty text-white/85">
            We start with a site survey, then send a proposal shaped around what you need.
          </p>
        </Reveal>
        <Reveal order={1} className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="white">
            Request a site survey
          </ButtonLink>
          <ButtonLink href={phone.href} variant="outline">
            <Phone className="size-4" aria-hidden />
            {phone.display}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
