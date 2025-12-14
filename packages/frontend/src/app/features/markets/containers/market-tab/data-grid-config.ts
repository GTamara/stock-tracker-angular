import { EFinancialInstrumentCategories, FinancialInstrumentKey, isFinancialInstrumentKeyGuard } from '../../../../core/models/financial-instrument';

const ALL_COLUMNS = {
  SYMBOL: 'symbol',
  NAME: 'name',
  PRICE: 'price',
  CHANGE: 'change',
  CHANGE_PERCENT: 'changePercent',
  YIELD: 'yield',
  MATURITY: 'maturity'
} as const;

const COLUMN_SETS = {
  BONDS: [
    ALL_COLUMNS.SYMBOL,
    ALL_COLUMNS.NAME,
    ALL_COLUMNS.PRICE,
    ALL_COLUMNS.CHANGE,
    ALL_COLUMNS.CHANGE_PERCENT,
    ALL_COLUMNS.YIELD,
    ALL_COLUMNS.MATURITY
  ] as const,

  STOCKS: [
    ALL_COLUMNS.SYMBOL,
    ALL_COLUMNS.NAME,
    ALL_COLUMNS.PRICE,
    ALL_COLUMNS.CHANGE,
    ALL_COLUMNS.CHANGE_PERCENT,
    ALL_COLUMNS.YIELD
  ] as const,
} as const;

export class GridConfig {

  static getColumnsByCategory(category: EFinancialInstrumentCategories): FinancialInstrumentKey[] {
    let columns: readonly string[];

    if (category === EFinancialInstrumentCategories.BONDS) {
      columns = COLUMN_SETS.BONDS;
    } else {
      columns = COLUMN_SETS.STOCKS
    }

    if (columns.every(isFinancialInstrumentKeyGuard)) {
      return [...columns];
    } else {
      console.error('Некорректные колонки');
      return [] as FinancialInstrumentKey[];
    }
  }
}
