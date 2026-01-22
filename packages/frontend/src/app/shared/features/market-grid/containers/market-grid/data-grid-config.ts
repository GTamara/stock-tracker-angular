import { ALL_FI_KEYS, EMarkets, FinancialInstrumentKey, isFinancialInstrumentKeyGuard } from '@core/models/financial-instrument';

const COLUMN_SETS = {
  [EMarkets.BONDS]: [
    ALL_FI_KEYS.SYMBOL,
    ALL_FI_KEYS.NAME,
    ALL_FI_KEYS.YIELD,
    ALL_FI_KEYS.PRICE,
    ALL_FI_KEYS.CHANGE,
    ALL_FI_KEYS.MATURITY
  ] as const,

  [EMarkets.STOCKS]: [
    ALL_FI_KEYS.SYMBOL,
    ALL_FI_KEYS.NAME,
    ALL_FI_KEYS.PRICE,
    ALL_FI_KEYS.CHANGE,
    ALL_FI_KEYS.CHANGE_PERCENT,
  ] as const,

  INDIXES: [
    ALL_FI_KEYS.SYMBOL,
    ALL_FI_KEYS.NAME,
    ALL_FI_KEYS.PRICE,
    ALL_FI_KEYS.CHANGE,
    ALL_FI_KEYS.CHANGE_PERCENT,
    ALL_FI_KEYS.REGION,
  ] as const,

  [EMarkets.CURRENCIES]: [
    ALL_FI_KEYS.SYMBOL,
    ALL_FI_KEYS.NAME,
    ALL_FI_KEYS.PRICE,
    ALL_FI_KEYS.CHANGE,
    ALL_FI_KEYS.CHANGE_PERCENT,
  ] as const,
} as const;

export class GridConfig {

  static getColumnsSetByCategory(category: EMarkets): Set<FinancialInstrumentKey> {
    let columns: readonly FinancialInstrumentKey[];

    switch (category) {
      case EMarkets.BONDS:
        columns = COLUMN_SETS[EMarkets.BONDS];
        break;
      case EMarkets.WORLD_INDEXES:
      case EMarkets.RUSSIAN_INDEXES:
        columns = COLUMN_SETS.INDIXES;
        break;
      case EMarkets.ETFs:
      case EMarkets.COMMODITIES:
      case EMarkets.CURRENCIES:
        columns = COLUMN_SETS[EMarkets.CURRENCIES];
        break;
      case EMarkets.CRYPTO:
      case EMarkets.STOCKS:
        columns = COLUMN_SETS[EMarkets.STOCKS];
        break;
    }

    if (columns.every(isFinancialInstrumentKeyGuard)) {
      return new Set(columns);
    } else {
      console.error('Некорректные колонки:', columns);
      return new Set();
    }
  }
}
