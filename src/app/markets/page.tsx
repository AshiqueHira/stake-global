import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactBand, MarketRows } from "@/components/market-page";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Forex, Metals & Indices | Stake Global",
  "Explore the Forex, Metals, and Indices markets covered by Stake Global and learn what influences these financial markets.",
  "/markets/",
);

export default function Page() {
  return (
    <>
      <section className="wrap page-hero">
        <Breadcrumbs path="/markets/" />
        <h1>
          Global markets.
          <br />
          <span className="muted">A considered perspective.</span>
        </h1>
        <p className="intro">
          Explore Forex, Metals, and Indices through Stake Global. Learn what
          shapes these markets and speak with our team about specific
          instruments and availability.
        </p>
      </section>
      <section className="wrap section" aria-label="Markets">
        <MarketRows />
      </section>
      <div className="wrap section">
        <div className="notice">
          <strong>Understand the product before trading.</strong>Market
          descriptions are general information. They do not establish the terms
          of a particular product, account, or service. Confirm the relevant
          details with our team.
        </div>
      </div>
      <ContactBand />
    </>
  );
}
