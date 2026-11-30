export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/site";

/** Production allows crawling; previews and local builds stay blocked. */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
