/**
 * Single source of truth for Spotless Facilities brand data.
 * Plain data only: no logic, no secrets. Unknown values are "TBD".
 *
 * Facts come from docs/source/spotless-brochure.pdf.
 * Logo colours are measured from docs/source/spotless-logo-original.jpeg.
 * `app/globals.css` mirrors `colors` (CSS cannot import this file) and
 * `app/layout.tsx` loads the font. Change them together.
 */
export const BRAND = {
  name: "Spotless Facilities",
  legalName: "Spotless Facilities Private Limited",
  founded: 2010,
  tagline: "TBD",
  description:
    "Integrated facility management company based in Hyderabad, serving clients across Telangana and Andhra Pradesh. Established in 2010.",
  vision:
    "To be a leading and trusted facility management partner, recognized for excellence, innovation and sustainable service solutions.",
  mission:
    "To deliver integrated, efficient and cost-effective facility solutions through skilled manpower, professional management and consistent service standards, ensuring client satisfaction and operational excellence.",

  logo: {
    src: "/brand/logo.png",
    width: 1116,
    height: 268,
    alt: "Spotless Facilities Pvt Ltd",
  },

  colors: {
    // Measured from the logo
    blue: "#013494",
    green: "#40ac1f",
    grey: "#4c4c4c",

    // Derived from the blue for the interface
    navy: "#011d54",
    background: "#ffffff",
    foreground: "#0f1a33",
    primary: "#013494",
    primaryForeground: "#ffffff",
    muted: "#f3f6fb",
    mutedForeground: "#4c566b",
    border: "#dbe2ee",
  },

  // Montserrat is the brochure's typeface. The owner asked for Marcellus headings
  fonts: { heading: "Marcellus", body: "Montserrat" },

  contact: {
    phones: [
      { display: "+91 95151 54432", href: "tel:+919515154432" },
      { display: "+91 78426 37555", href: "tel:+917842637555" },
    ],
    email: "hello@spotlessgo.com",
    whatsapp: "TBD",
    location: "Hyderabad, Telangana",
    areasServed: ["Telangana", "Andhra Pradesh"],
    streetAddress: "TBD",
    businessHours: "TBD",
  },

  // The brochure gives brand handles but no profile links
  socials: {
    linkedin: "TBD",
    instagram: "TBD",
    facebook: "TBD",
  },
} as const;
