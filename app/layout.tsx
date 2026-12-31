import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { BRAND } from "@/brand_manifest";
import { APPLayout } from "@/components/layout/APPLayout";
import { OrganizationSchema } from "@/components/layout/OrganizationSchema";
import { SITE_URL } from "@/constants/site";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BRAND.name, template: `%s | ${BRAND.name}` },
  description: BRAND.description,
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    locale: "en_IN",
    title: BRAND.name,
    description: BRAND.description,
  },
  twitter: { card: "summary_large_image", title: BRAND.name, description: BRAND.description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${poppins.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <OrganizationSchema />
        <APPLayout>{children}</APPLayout>
      </body>
    </html>
  );
}
