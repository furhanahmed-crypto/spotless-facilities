import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Call or email Spotless Facilities in Hyderabad about housekeeping, security, maintenance and other facility services for your site.",
  alternates: { canonical: "/contact" },
};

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
        </section>
      </div>
    </>
  );
}
