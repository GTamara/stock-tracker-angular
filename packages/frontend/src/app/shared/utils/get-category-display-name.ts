import { EFinancialInstrumentCategories } from '../../core/models/financial-instrument';

export const getCategoryDisplayName = (category: EFinancialInstrumentCategories): string => {
  switch (category) {
    case EFinancialInstrumentCategories.STOCKS:
      return 'Stocks';
    case EFinancialInstrumentCategories.CURRENCIES:
      return 'Currencies';
    case EFinancialInstrumentCategories.COMMODITIES:
      return 'Commodities';
    case EFinancialInstrumentCategories.RUSSIAN_INDEXES:
      return 'Russian Indices';
    case EFinancialInstrumentCategories.WORLD_INDICES:
      return 'World Indices';
    case EFinancialInstrumentCategories.CRYPTO:
      return 'Crypto';
    case EFinancialInstrumentCategories.ETFs:
      return 'ETFs';
    case EFinancialInstrumentCategories.BONDS:
      return 'Bonds';
  }
}
