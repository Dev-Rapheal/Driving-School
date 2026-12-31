
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

const siteUrl = "https://example.com";

type PageSEO = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageSEO): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}${path}`,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.shortName}`,
      description,
      url: `${siteUrl}${path}`,
      siteName: SITE_CONFIG.name,
      locale: "en_NG",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.shortName}`,
      description,
    },
  };
}
