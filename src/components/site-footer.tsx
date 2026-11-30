import Link from "next/link";
import { Brand } from "./brand";
import { findRoute } from "@/lib/routes";
import { markets } from "@/lib/markets";

function children(path: string) {
  return (findRoute(path)?.children ?? []).map((route) => (
    <Link key={route.path} href={route.path}>
      {route.label}
    </Link>
  ));
}

export function SiteFooter() {
  return (
    <footer className="wrap">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Trade Beyond the Limits.</p>
        </div>
        <div className="footer-col">
          <strong>Markets</strong>
          <Link href="/markets/">All Markets</Link>
          {markets.map((market) => (
            <Link key={market.slug} href={`/markets/#${market.slug}`}>
              {market.name}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <strong>Platforms</strong>
          <Link href="/platforms/">All Platforms</Link>
          {children("/platforms/")}
          <Link href="/open-account/">Open Live Account</Link>
        </div>
        <div className="footer-col">
          <strong>Company</strong>
          <Link href="/about/">About Stake Global</Link>
          <Link href="/about/#approach">Our Approach</Link>
          <Link href="/contact/">Contact Our Team</Link>
          <Link href="/faqs/">FAQs</Link>
        </div>
        <div className="footer-col">
          <strong>Legal</strong>
          <Link href="/legal/">Important Information</Link>
          {children("/legal/")}
        </div>
      </div>
      <div className="footer-risk">
        Trading financial instruments involves risk. Understand the risks
        associated with the products you intend to trade before making a
        decision. The information on this website is general information and is
        not personalised investment advice.
      </div>
      <div className="footer-end">
        <span>© 2026 Stake Global. All rights reserved.</span>
        <span className="preview-note">
          Private website review · Legal information awaiting approval
        </span>
      </div>
    </footer>
  );
}
