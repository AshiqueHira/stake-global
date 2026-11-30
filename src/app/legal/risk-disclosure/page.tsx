import { LegalDocument, PendingNotice } from "@/components/legal-document";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Risk Disclosure | Stake Global",
  "Understand the risks of trading financial instruments with Stake Global.",
  "/legal/risk-disclosure/",
);

export default function Page() {
  return (
    <LegalDocument path="/legal/risk-disclosure/" title="Risk Disclosure">
      <PendingNotice />
      <h2>Trading involves risk</h2>
      <p>
        Trading financial instruments involves risk. Market prices can move
        against your position. Understand the risks associated with the products
        you intend to trade before making a decision. The information on this
        website is general information and is not personalised investment
        advice.
      </p>
    </LegalDocument>
  );
}
