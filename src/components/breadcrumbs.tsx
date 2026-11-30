import Link from "next/link";
import { routeTrail } from "@/lib/routes";
import { siteUrl } from "@/lib/site";

/** Visible breadcrumb trail plus BreadcrumbList JSON-LD, derived from the route tree. */
export function Breadcrumbs({ path }: { path: string }) {
  const trail = routeTrail(path);
  if (!trail.length) throw new Error(`Breadcrumbs: ${path} is not in routeTree`);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((route, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: route.crumb ?? route.label,
      item: `${siteUrl}${route.path}`,
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="eyebrow breadcrumbs">
        <ol>
          {trail.map((route, index) => {
            const current = index === trail.length - 1;
            return (
              <li
                key={route.path}
                aria-current={current ? "page" : undefined}
              >
                {index > 0 && <span aria-hidden="true">/</span>}
                {current ? (
                  (route.crumb ?? route.label)
                ) : (
                  <Link href={route.path}>{route.crumb ?? route.label}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
