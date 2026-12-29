import type { MetadataRoute } from "next";
import { SERVICES } from "@/constants/services";
import { SITE_URL } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/industries", "/contact"];
  const servicePages = SERVICES.map((service) => `/services/${service.slug}`);

  return [...pages, ...servicePages].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
