import { LegalDocument, PendingNotice } from "@/components/legal-document";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Privacy Policy | Stake Global",
  "How Stake Global handles personal information submitted through this website.",
  "/legal/privacy-policy/",
);

export default function Page() {
  return (
    <LegalDocument path="/legal/privacy-policy/" title="Privacy Policy">
      <PendingNotice />
    </LegalDocument>
  );
}
