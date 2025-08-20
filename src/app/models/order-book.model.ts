import { Quote } from "./quote.model";


export interface OrderBook {
  internalMarketId: string;
  outcome: string;
  bids: Quote[];
  asks: Quote[];
}