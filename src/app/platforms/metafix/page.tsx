import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactBand } from "@/components/market-page";
import { TextLink } from "@/components/ui";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "MetaFix Trader Platform | Stake Global",
  "Discover MetaFix Trader, available through Stake Global: charting, technical analysis, and automated trading. Ask our team about platform access.",
  "/platforms/metafix/",
);

export default function Page() {
  return (
    <>
      <section className="wrap page-hero">
        <Breadcrumbs path="/platforms/metafix/" />
        <h1>
          MetaFix Trader.
          <br />
          <span className="muted">Built for considered decisions.</span>
        </h1>
        <p className="intro">
          MetaFix Trader is available through Stake Global. Our team can guide
          you on platform access, supported instruments, and the requirements
          for your account.
        </p>
      </section>
      <section className="wrap section two-col">
        <div className="platform-page-card">
          <div className="eyebrow">Available through Stake Global</div>
          <h2 className="platform-brand">
            <img
              className="platform-icon"
              src={assetPath("/assets/metafix-icon.png")}
              width="277"
              height="286"
              alt=""
            />
            MetaFix Trader
          </h2>
        </div>
        <article className="platform-page-card">
          <p>
            An established platform for charting, technical analysis, and
            automated trading, with features determined by the supported
            configuration.
          </p>
          <ul>
            <li>Charting and analytical tools</li>
            <li>Automated trading capabilities</li>
            <li>Configuration-specific market access</li>
          </ul>
          <TextLink href="/contact/?inquiry=platform">Ask about MetaFix</TextLink>
        </article>
      </section>
      <section className="wrap section two-col">
        <div className="platform-page-card">
          <div className="eyebrow">Markets on MetaFix</div>
          <h2>What you can explore</h2>
        </div>
        <article className="platform-page-card">
          <p>
            Learn about the markets covered by Stake Global, then confirm with
            our team which instruments are enabled for your account.
          </p>
          <ul>
            <li>Forex</li>
            <li>Metals</li>
            <li>Indices</li>
          </ul>
          <TextLink href="/markets/">Explore our markets</TextLink>
        </article>
      </section>
      <div className="wrap section content-divider">
        <div className="notice">
          <strong>
            Platform features depend on your account and configuration.
          </strong>
          Confirm supported instruments and enabled features with our team.
          Platform availability does not imply that every standard platform
          feature or market is available on every account.
        </div>
      </div>
      <ContactBand />
    </>
  );
}
