import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContractSteps } from "@/components/services/ContractSteps";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { ServiceIncludes } from "@/components/services/ServiceIncludes";
import { ContactBand } from "@/components/shared/ContactBand";
import { PageHeader } from "@/components/shared/PageHeader";
import { SERVICES } from "@/constants/services";

// Only the slugs below exist. Any other address shows the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) notFound();

  // "Safety Nets & Grills services" reads badly, so that page skips the word.
  const title =
    slug === "safety-nets-grills"
      ? `${service.name} in Hyderabad`
      : `${service.name} services in Hyderabad`;

  return {
    title,
    description: `${service.summary} Request a site survey in Hyderabad.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader
        title={service.name}
        description={service.summary}
        photo={service.photo}
        photoAlt={service.photoAlt}
        breadcrumb={<ServiceBreadcrumb name={service.name} />}
      />
      <ServiceIncludes service={service} />
      <ContractSteps />
      <RelatedServices slug={service.slug} />
      <ContactBand />
    </>
  );
}
