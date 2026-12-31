import type { Metadata } from "next";
import { BRAND } from "@/brand_manifest";

// Public website address. Set NEXT_PUBLIC_SITE_URL when the domain is decided.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
};

// Each page sets title, description, canonical and share tags. Open Graph on a
// page replaces the layout object, so site name and locale are repeated here.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMeta): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${BRAND.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      type: "website",
      siteName: BRAND.name,
      locale: "en_IN",
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: "Spotless Facilities Pvt Ltd, integrated facility management, Hyderabad",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
    },
  };
}
