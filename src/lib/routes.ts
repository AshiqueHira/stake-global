/**
 * Single source of truth for the site hierarchy.
 * Header, footer, breadcrumbs, and sitemap.xml are all derived from this tree,
 * so adding a page here keeps navigation, structured data, and the sitemap in sync.
 */
export type Route = {
  path: string;
  /** Short label used in navigation and breadcrumbs. */
  label: string;
  /** Longer breadcrumb name when it differs from the nav label. */
  crumb?: string;
  /** Show in the header's main navigation (top-level sections only). */
  nav?: boolean;
  /**
   * Content not yet approved (e.g. legal text). The page is published so links
   * work, but it is marked noindex and left out of the sitemap until approved.
   */
  pending?: boolean;
  children?: Route[];
};

export const routeTree: Route = {
  path: "/",
  label: "Home",
  children: [
    {
      path: "/markets/",
      label: "Markets",
      nav: true,
      children: [
        { path: "/markets/forex/", label: "Forex" },
        { path: "/markets/metals/", label: "Metals" },
        { path: "/markets/indices/", label: "Indices" },
      ],
    },
    {
      path: "/platforms/",
      label: "Platforms",
      nav: true,
      children: [{ path: "/platforms/metafix/", label: "MetaFix Trader" }],
    },
    { path: "/open-account/", label: "Open Live Account" },
    {
      path: "/about/",
      label: "About",
      crumb: "About Stake Global",
      nav: true,
    },
    { path: "/contact/", label: "Contact", nav: true },
    { path: "/faqs/", label: "FAQs" },
    {
      path: "/legal/",
      label: "Legal",
      children: [
        {
          path: "/legal/risk-disclosure/",
          label: "Risk Disclosure",
          pending: true,
        },
        {
          path: "/legal/privacy-policy/",
          label: "Privacy Policy",
          pending: true,
        },
        {
          path: "/legal/terms/",
          label: "Terms & Conditions",
          pending: true,
        },
      ],
    },
  ],
};

/** Every route, depth-first, with its depth (home = 0). */
export function flattenRoutes(
  node: Route = routeTree,
  depth = 0,
): (Route & { depth: number })[] {
  return [
    { ...node, depth },
    ...(node.children ?? []).flatMap((child) =>
      flattenRoutes(child, depth + 1),
    ),
  ];
}

export function findRoute(path: string): Route | undefined {
  return flattenRoutes().find((route) => route.path === path);
}

/** Home → … → the route at `path`. Empty if the path is not in the tree. */
export function routeTrail(path: string, node: Route = routeTree): Route[] {
  if (node.path === path) return [node];
  for (const child of node.children ?? []) {
    const trail = routeTrail(path, child);
    if (trail.length) return [node, ...trail];
  }
  return [];
}

export const navRoutes = (routeTree.children ?? []).filter(
  (route) => route.nav,
);
