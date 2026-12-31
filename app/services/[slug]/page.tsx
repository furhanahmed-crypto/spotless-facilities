import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoomScene } from "@/components/drawings/RoomScene";
import { HowWeWork } from "@/components/process/HowWeWork";
import { FaqSchema } from "@/components/services/FaqSchema";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { ServiceFaqs } from "@/components/services/ServiceFaqs";
import { ServiceIncludes } from "@/components/services/ServiceIncludes";
import { ServiceOverview } from "@/components/services/ServiceOverview";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceUses } from "@/components/services/ServiceUses";
import { ContactBand } from "@/components/shared/ContactBand";
import { PageHeader } from "@/components/shared/PageHeader";
import { getServiceDetail } from "@/constants/service-details";
import { SERVICES } from "@/constants/services";
import { pageMetadata } from "@/constants/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);
  if (!detail) notFound();

  return pageMetadata({
    title: detail.seoTitle,
    description: detail.seoDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) notFound();

  return (
    <>
      <FaqSchema faqs={detail.faqs} />
      <PageHeader
        title={service.name}
        description={service.summary}
        visual={<RoomScene slug={slug} isLit />}
        breadcrumb={<ServiceBreadcrumb name={service.name} />}
      />
      <ServiceOverview service={service} detail={detail} />
      <ServiceIncludes detail={detail} />
      <ServiceBenefits detail={detail} />
      <ServiceUses detail={detail} />
      <ServiceProcess detail={detail} />
      <HowWeWork />
      <ServiceFaqs faqs={detail.faqs} />
      <RelatedServices slug={service.slug} />
      <ContactBand />
    </>
  );
}
