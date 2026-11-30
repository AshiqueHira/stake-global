export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { flattenRoutes } from "@/lib/routes";
import { siteUrl } from "@/lib/site";

const priorityByDepth = [1, 0.8, 0.6];

/** Built from the route tree; pending (unapproved) pages are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return flattenRoutes()
    .filter((route) => !route.pending)
    .map((route) => ({
      url: `${siteUrl}${route.path}`,
      changeFrequency: route.depth === 0 ? "weekly" : "monthly",
      priority: priorityByDepth[route.depth] ?? 0.5,
    }));
}
