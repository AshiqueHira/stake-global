import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowIcon, ButtonLink, TextLink } from "@/components/ui";
import { markets, type Market } from "@/lib/markets";

/** Clickable list of markets, linking each row to its own page. */
export function MarketRows({ exclude }: { exclude?: Market["slug"] }) {
  return (
    <>
      {markets
        .filter((market) => market.slug !== exclude)
        .map((market) => (
          <Link
            key={market.slug}
            className="market-row"
            href={`/markets/${market.slug}/`}
          >
            <span className="num">{market.num}</span>
            <h3>{market.name}</h3>
            <p>{market.teaser}</p>
            <span className="circle-arrow" aria-hidden="true">
              <ArrowIcon />
            </span>
          </Link>
        ))}
    </>
  );
}

export function ContactBand() {
  return (
    <section className="wrap cta-band" aria-label="Contact Stake Global">
      <h2>
        Your next move.
        <br />
        Let’s talk.
      </h2>
      <ButtonLink href="/contact/" className="white">
        Contact Our Team
      </ButtonLink>
    </section>
  );
}

export function MarketPage({ market }: { market: Market }) {
  return (
    <>
      <section className="wrap page-hero">
        <Breadcrumbs path={`/markets/${market.slug}/`} />
        <h1>
          {market.headline[0]}
          <br />
          <span className="muted">{market.headline[1]}</span>
        </h1>
        <p className="intro">{market.intro}</p>
      </section>
      <div className="wrap">
        <section className="market-detail">
          <div>
            <span className="num">{market.num} / MARKET OVERVIEW</span>
            <h2>{market.name} with Stake Global</h2>
          </div>
          <div>
            {market.sections.map((section) => (
              <div key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
            <div className="below-link">
              <TextLink href="/contact/?inquiry=platform">
                Ask about {market.name}
              </TextLink>
            </div>
          </div>
        </section>
      </div>
      <div className="wrap section">
        <div className="notice">
          <strong>Understand the product before trading.</strong>Market
          descriptions are general information. They do not establish the terms
          of a particular product, account, or service. Confirm the relevant
          details with our team.
        </div>
      </div>
      <section className="wrap section" aria-labelledby="more-markets">
        <div className="eyebrow" id="more-markets">
          More markets
        </div>
        <MarketRows exclude={market.slug} />
        <div className="section-bottom">
          <TextLink href="/markets/">All markets</TextLink>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
