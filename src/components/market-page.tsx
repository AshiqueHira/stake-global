import Link from "next/link";
import { ArrowIcon, ButtonLink, TextLink } from "@/components/ui";
import { markets } from "@/lib/markets";

/** Clickable list of markets, linking each row to its section on /markets/. */
export function MarketRows() {
  return (
    <>
      {markets.map((market) => (
        <Link
          key={market.slug}
          className="market-row"
          href={`/markets/#${market.slug}`}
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

/** Full market sections for the /markets/ page. */
export function MarketSections() {
  return (
    <>
      {markets.map((market) => (
        <section
          key={market.slug}
          className="market-detail"
          id={market.slug}
        >
          <div>
            <span className="num">{market.num} / MARKET OVERVIEW</span>
            <h2>{market.name}</h2>
          </div>
          <div>
            <p>{market.intro}</p>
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
