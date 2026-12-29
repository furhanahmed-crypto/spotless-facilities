import { BRAND } from "@/brand_manifest";
import { SITE_URL } from "@/constants/site";

// Company details for search engines (schema.org).
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    legalName: BRAND.legalName,
    description: BRAND.description,
    foundingDate: String(BRAND.founded),
    url: SITE_URL,
    logo: `${SITE_URL}${BRAND.logo.src}`,
    email: BRAND.contact.email,
    telephone: BRAND.contact.phones.map((phone) => phone.display),
    areaServed: BRAND.contact.areasServed,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
