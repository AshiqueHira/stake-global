import { LegalDocument, PendingNotice } from "@/components/legal-document";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Terms & Conditions | Stake Global",
  "The terms and conditions for using the Stake Global website.",
  "/legal/terms/",
);

export default function Page() {
  return (
    <LegalDocument path="/legal/terms/" title="Terms & Conditions">
      <PendingNotice />
    </LegalDocument>
  );
}
