import { MarketPage } from "@/components/market-page";
import { getMarket } from "@/lib/markets";
import { pageMetadata } from "@/lib/site";

const market = getMarket("metals");

export const metadata = pageMetadata(
  market.metaTitle,
  market.metaDescription,
  "/markets/metals/",
);

export default function Page() {
  return <MarketPage market={market} />;
}
