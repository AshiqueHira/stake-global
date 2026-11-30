import { MarketPage } from "@/components/market-page";
import { getMarket } from "@/lib/markets";
import { pageMetadata } from "@/lib/site";

const market = getMarket("forex");

export const metadata = pageMetadata(
  market.metaTitle,
  market.metaDescription,
  "/markets/forex/",
);

export default function Page() {
  return <MarketPage market={market} />;
}
