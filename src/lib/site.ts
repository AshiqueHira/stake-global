import type { Metadata } from "next";
import { findRoute } from "./routes";

/**
 * Canonical origin. Production is www.stakeglobal.net (the apex redirects there).
 * NEXT_PUBLIC_SITE_URL overrides it, e.g. for the GitHub Pages subpath build.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.stakeglobal.net"
).replace(/\/$/, "");
export const siteName = "Stake Global";

/**
 * Only the Vercel production deployment is indexable. Preview deployments,
 * local builds, and other hosts stay noindex. SITE_INDEXABLE=true forces it on.
 */
export const isIndexable =
  process.env.VERCEL_ENV === "production" ||
  process.env.SITE_INDEXABLE === "true";

export function pageMetadata(
  title: string,
  description: string,
  pathname: string,
): Metadata {
  const indexable = isIndexable && !findRoute(pathname)?.pending;
  const artwork =
    pathname.startsWith("/platforms/")
      ? {
          url: "/assets/platforms-glass.webp",
          alt: "Ruby glass fins in interlocking waves",
        }
      : pathname === "/about/"
        ? {
            url: "/assets/global-glass.webp",
            alt: "Sculptural ruby glass globe",
          }
        : {
            url: "/assets/red-glass-hero.webp",
            alt: "Ruby-red sculptural glass ribbon",
          };
  const canonical = `${siteUrl}${pathname}`;
  const imageUrl = `${siteUrl}${artwork.url}`;
  return {
    title,
    description,
    alternates: { canonical },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName,
      images: [
        {
          url: imageUrl,
          width: 1536,
          height: 1024,
          alt: artwork.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
