import { ALL_FI_KEYS, EFinancialInstrumentCategories, FinancialInstrumentKey, isFinancialInstrumentKeyGuard } from '../../../../core/models/financial-instrument';

const COLUMN_SETS = {
  [EFinancialInstrumentCategories.BONDS]: [
    ALL_FI_KEYS.SYMBOL,
    ALL_FI_KEYS.NAME,
    ALL_FI_KEYS.YIELD,
    ALL_FI_KEYS.PRICE,
    ALL_FI_KEYS.CHANGE,
    ALL_FI_KEYS.CHANGE_PERCENT,
    ALL_FI_KEYS.MATURITY
  ] as const,

  [EFinancialInstrumentCategories.STOCKS]: [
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

  [EFinancialInstrumentCategories.CURRENCIES]: [
    ALL_FI_KEYS.SYMBOL,
    ALL_FI_KEYS.NAME,
    ALL_FI_KEYS.PRICE,
    ALL_FI_KEYS.CHANGE,
    ALL_FI_KEYS.CHANGE_PERCENT,
  ] as const,
} as const;

export class GridConfig {

  static getColumnsSetByCategory(category: EFinancialInstrumentCategories): FinancialInstrumentKey[] {
    let columns: readonly string[];

    switch (category) {
      case EFinancialInstrumentCategories.BONDS:
        columns = COLUMN_SETS[EFinancialInstrumentCategories.BONDS];
        break;
      case EFinancialInstrumentCategories.WORLD_INDICES:
      case EFinancialInstrumentCategories.RUSSIAN_INDICES:
        columns = COLUMN_SETS.INDIXES;
        break;
      case EFinancialInstrumentCategories.ETFs:
      case EFinancialInstrumentCategories.COMMODITIES:
      case EFinancialInstrumentCategories.CURRENCIES:
        columns = COLUMN_SETS[EFinancialInstrumentCategories.CURRENCIES];
        break;
      case EFinancialInstrumentCategories.CRYPTO:
      case EFinancialInstrumentCategories.STOCKS:
        columns = COLUMN_SETS[EFinancialInstrumentCategories.STOCKS];
        break;
    }

    if (columns.every(isFinancialInstrumentKeyGuard)) {
      return [...columns];
    } else {
      console.error('Некорректные колонки:', columns);
      return [] as FinancialInstrumentKey[];
    }
  }
}
