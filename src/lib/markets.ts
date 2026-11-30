/** Content for the /markets/ page sections (#forex, #metals, #indices). General information only. */
export type Market = {
  slug: "forex" | "metals" | "indices";
  name: string;
  num: string;
  /** One-line summary for the homepage and footer rows. */
  teaser: string;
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
    intro:
      "Currency markets reflect the relative value of one currency against another. Price movements are influenced by economic developments and changing expectations.",
    sections: [
      {
        heading: "How currency pairs work",
        paragraphs: [
          "Currencies are quoted in pairs, such as EUR/USD. The first currency is the base and the second is the quote. The price shows how much of the quote currency one unit of the base currency is worth.",
        ],
      },
      {
        heading: "What moves the market?",
        paragraphs: [
          "Interest rates, inflation, economic releases, and geopolitical developments can influence currency prices. Central bank decisions and the expectations around them are often closely watched.",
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
    intro:
      "Metals markets connect economic activity, supply, demand, and investor sentiment. Different metals can respond differently to changes in the global economy.",
    sections: [
      {
        heading: "Precious and industrial metals",
        paragraphs: [
          "Precious metals such as gold and silver are often discussed in the context of stores of value and periods of uncertainty. Industrial metals are more closely linked to manufacturing and construction activity.",
        ],
      },
      {
        heading: "What moves the market?",
        paragraphs: [
          "Industrial demand, supply conditions, currency movements, and broader economic uncertainty can influence metal prices.",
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
    intro:
      "A market index measures the performance of a defined group of securities. It provides a way to observe movements across a segment of a financial market.",
    sections: [
      {
        heading: "How an index is built",
        paragraphs: [
          "Each index follows a defined methodology that sets which companies are included and how much weight each one carries.",
        ],
      },
      {
        heading: "What moves the market?",
        paragraphs: [
          "Company earnings, sector developments, interest-rate expectations, and economic conditions can influence index movements.",
        ],
      },
      beforeYouProceed,
    ],
  },
];
