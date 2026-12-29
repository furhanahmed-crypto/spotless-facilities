import type { Metadata } from "next";
import { Marcellus, Montserrat } from "next/font/google";
import { BRAND } from "@/brand_manifest";
import { APPLayout } from "@/components/layout/APPLayout";
import { OrganizationSchema } from "@/components/layout/OrganizationSchema";
import { SITE_URL } from "@/constants/site";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400", // the only weight it has
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BRAND.name, template: `%s | ${BRAND.name}` },
  description: BRAND.description,
  openGraph: { type: "website", siteName: BRAND.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${montserrat.variable} ${marcellus.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <OrganizationSchema />
        <APPLayout>{children}</APPLayout>
      </body>
    </html>
  );
}
