import { EMarkets } from '@core/models/financial-instrument';

export const getCategoryDisplayName = (category: EMarkets): string => {
  switch (category) {
    case EMarkets.STOCKS:
      return 'Stocks';
    case EMarkets.CURRENCIES:
      return 'Currencies';
    case EMarkets.COMMODITIES:
      return 'Commodities';
    case EMarkets.RUSSIAN_INDEXES:
      return 'Russian Indices';
    case EMarkets.WORLD_INDEXES:
      return 'World Indices';
    case EMarkets.CRYPTO:
      return 'Crypto';
    case EMarkets.ETFs:
      return 'ETFs';
    case EMarkets.BONDS:
      return 'Bonds';
  }
}
