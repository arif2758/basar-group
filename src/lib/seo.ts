import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://bachar.vercel.app";

export const SITE_DESCRIPTION =
  "উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জের সবার জন্য সমন্বিত প্ল্যাটফর্ম";

const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 620,
  alt: "বাছার গ্রুপ — Learn. Earn. Empower.",
  type: "image/png",
};

interface DepartmentMetadataInput {
  title: string;
  description?: string;
  path: string;
  keywords?: string[];
  ogTitle?: string;
}

/**
 * Shared metadata builder for BASAR Group departments.
 * Always keeps the central site OG image (/og-image.png, 1200x620)
 * while setting dynamic title, description, canonical URL, and social tags.
 */
export function buildDepartmentMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  keywords,
  ogTitle,
}: DepartmentMetadataInput): Metadata {
  const socialTitle = ogTitle || title;
  const canonicalUrl = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "bn_BD",
      url: canonicalUrl,
      siteName: "বাছার গ্রুপ",
      title: socialTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}
