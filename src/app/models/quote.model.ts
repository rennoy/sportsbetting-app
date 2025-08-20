export interface Quote {
  price: string;
  quote: {
    originPrice: number;
    originSize: number;
    originSizeUnit: string;
    side: string;
    timestamp: number;
    originOddsFormat: string;
    normalizedPrice: number;
    normalizedOddsFormat: string;
    normalizedSizeUnit: string;
    normalizedSize: number;
  };
}
