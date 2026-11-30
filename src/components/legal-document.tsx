import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TextLink } from "@/components/ui";

/**
 * Shell for a legal document page. While the route is `pending` in routes.ts,
 * the page shows a status notice and is noindex. Replace `children` with the
 * approved text and remove `pending` to publish it.
 */
export function LegalDocument({
  path,
  title,
  children,
}: {
  path: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="wrap page-hero">
        <Breadcrumbs path={path} />
        <h1>{title}</h1>
      </section>
      <section className="wrap section content-divider">
        <div className="legal-content">
          {children}
          <div className="below-link">
            <TextLink href="/legal/">All legal information</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function PendingNotice() {
  return (
    <div className="notice">
      <strong>Document pending approval</strong>The approved version of this
      document has not yet been published. Contact our team if you need this
      information before it is available here.
    </div>
  );
}
