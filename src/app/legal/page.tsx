import { Breadcrumbs } from "@/components/breadcrumbs";
import { TextLink } from "@/components/ui";
import { findRoute } from "@/lib/routes";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Legal & Important Information | Stake Global",
  "Company, regulatory, risk, privacy, and terms information for Stake Global, including how account requests are handled.",
  "/legal/",
);

export default function Page() {
  const documents = findRoute("/legal/")?.children ?? [];
  return (
    <>
      <section className="wrap page-hero">
        <Breadcrumbs path="/legal/" />
        <h1>
          Clarity matters.
          <br />
          <span className="muted">So does the detail.</span>
        </h1>
        <p className="intro">
          Company, regulatory, and policy information for Stake Global.
        </p>
      </section>
      <section className="wrap section content-divider">
        <div className="legal-content">
          <h2>Company and regulatory information</h2>
          <p>
            The full legal entity details, permitted activities, eligible client
            jurisdictions, and any applicable regulatory statements require
            confirmation. A UAE location does not by itself establish regulatory
            permissions or authorisation to serve clients globally.
          </p>
          <h2>Account requests</h2>
          <p>
            Account opening is handled manually by the team outside this
            website. An inquiry does not create an account and does not
            constitute account approval. This website does not provide trading,
            deposits, or customer account management.
          </p>
          <h2>Policies and disclosures</h2>
          {documents.map((document) => (
            <p key={document.path}>
              <TextLink href={document.path}>{document.label}</TextLink>
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
