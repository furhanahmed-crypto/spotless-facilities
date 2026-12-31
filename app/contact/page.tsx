import type { Metadata } from "next";
import Link from "next/link";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SERVICES } from "@/constants/services";
import { pageMetadata } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact us in Hyderabad",
  description:
    "Call or email Spotless Facilities about housekeeping, security, maintenance and other facility services for sites in Telangana and Andhra Pradesh.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Tell us what your site needs"
        description="Call, email or fill in the form. We start with a site survey, then send a proposal shaped around your site."
      />
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8 lg:py-24">
        <ContactDetails />
        <section>
          <SectionHeading
            title="Write an enquiry"
            description="Fill this in and we will turn it into an email for you to send."
          />
          <Reveal>
            <EnquiryForm />
          </Reveal>
          <Reveal className="mt-10">
            <h2 className="text-2xl">Or start from a service</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-11 items-center rounded-lg border px-4 font-medium text-primary hover:border-primary"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>
    </>
  );
}
