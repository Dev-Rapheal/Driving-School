import type { Metadata } from "next";

import { SITE_CONFIG } from "@/lib/constants";
import LoadingScreen from "@/components/animations/loading-screen";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import WhatsAppButton from "@/components/ui/whatsapp-button";
import LocalBusinessSchema from "@/components/seo/local-business-schema";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),

  title: {
    default: "PAL-DUNAMIS Driving School | Abuja",
    template: "%s | PAL-DUNAMIS Driving School",
  },

  description: SITE_CONFIG.description,

  applicationName: SITE_CONFIG.shortName,

  keywords: [
    "Driving School in Abuja",
    "Driving Lessons Abuja",
    "Driving Training Abuja",
    "Professional Driving School",
    "Beginner Driving Lessons",
    "Driving Education Nigeria",
  ],

  openGraph: {
    title: "PAL-DUNAMIS Driving School | Abuja",
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.shortName,
    type: "website",
    locale: "en_NG",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LocalBusinessSchema />
        <LoadingScreen />

        <SiteHeader />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <WhatsAppButton />

        <SiteFooter />
      </body>
    </html>
  );
}
