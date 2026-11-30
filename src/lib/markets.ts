/** Content for /markets/ and each /markets/<slug>/ page. General information only. */
export type Market = {
  slug: "forex" | "metals" | "indices";
  name: string;
  num: string;
  /** One-line summary for the overview and homepage rows. */
  teaser: string;
  metaTitle: string;
  metaDescription: string;
  headline: [string, string];
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const beforeYouProceed = {
  heading: "Before you proceed",
  paragraphs: [
    "Ask our team about specific instruments, product structure, trading conditions, and eligibility. Market prices can move against your position, and past movements do not indicate future results.",
  ],
};

export const markets: Market[] = [
  {
    slug: "forex",
    name: "Forex",
    num: "01",
    teaser:
      "Explore currency markets and the relationships between global economies.",
    metaTitle: "Forex Market Overview | Stake Global",
    metaDescription:
      "Learn how the foreign exchange market works, what moves currency prices, and how to ask Stake Global about Forex instruments and availability.",
    headline: ["Forex.", "Currencies in motion."],
    intro:
      "Currency markets reflect the relative value of one currency against another. Price movements are influenced by economic developments and changing expectations.",
    sections: [
      {
        heading: "How currency pairs work",
        paragraphs: [
          "Currencies are quoted in pairs, such as EUR/USD. The first currency is the base and the second is the quote. The price shows how much of the quote currency one unit of the base currency is worth.",
          "When the price of a pair rises, the base currency has strengthened relative to the quote currency. When it falls, the base currency has weakened.",
        ],
      },
      {
        heading: "What moves the market?",
        paragraphs: [
          "Interest rates, inflation, economic releases, and geopolitical developments can influence currency prices. Central bank decisions and the expectations around them are often closely watched.",
          "The foreign exchange market operates across global financial centres, so activity and liquidity can change through the trading day as different regions open and close.",
        ],
      },
      beforeYouProceed,
    ],
  },
  {
    slug: "metals",
    name: "Metals",
    num: "02",
    teaser:
      "Discover markets shaped by industrial demand, economic shifts, and global sentiment.",
    metaTitle: "Metals Market Overview | Stake Global",
    metaDescription:
      "Learn what influences metals markets such as gold and silver, and how to ask Stake Global about Metals instruments and availability.",
    headline: ["Metals.", "Value with substance."],
    intro:
      "Metals markets connect economic activity, supply, demand, and investor sentiment. Different metals can respond differently to changes in the global economy.",
    sections: [
      {
        heading: "Precious and industrial metals",
        paragraphs: [
          "Precious metals such as gold and silver are often discussed in the context of stores of value and periods of uncertainty. Industrial metals are more closely linked to manufacturing and construction activity.",
          "Metal prices are commonly quoted in US dollars, so movements in the dollar can also affect how prices change.",
        ],
      },
      {
        heading: "What moves the market?",
        paragraphs: [
          "Industrial demand, supply conditions, currency movements, and broader economic uncertainty can influence metal prices. Mining output, inventories, and interest-rate expectations may also play a role.",
        ],
      },
      beforeYouProceed,
    ],
  },
  {
    slug: "indices",
    name: "Indices",
    num: "03",
    teaser:
      "Explore the performance of groups of companies through market indices.",
    metaTitle: "Indices Market Overview | Stake Global",
    metaDescription:
      "Learn how stock market indices measure the performance of groups of companies, what moves them, and how to ask Stake Global about Indices.",
    headline: ["Indices.", "The market at a glance."],
    intro:
      "A market index measures the performance of a defined group of securities. It provides a way to observe movements across a segment of a financial market.",
    sections: [
      {
        heading: "How an index is built",
        paragraphs: [
          "Each index follows a defined methodology that sets which companies are included and how much weight each one carries. Some indices weight companies by market value, while others use different approaches.",
          "Because an index reflects many companies at once, it is often used as a reference point for the performance of a country, region, or sector.",
        ],
      },
      {
        heading: "What moves the market?",
        paragraphs: [
          "Company earnings, sector developments, interest-rate expectations, and economic conditions can influence index movements. Large constituents can have a greater effect on weighted indices.",
        ],
      },
      beforeYouProceed,
    ],
  },
];

export function getMarket(slug: Market["slug"]): Market {
  const market = markets.find((item) => item.slug === slug);
  if (!market) throw new Error(`Unknown market: ${slug}`);
  return market;
}
