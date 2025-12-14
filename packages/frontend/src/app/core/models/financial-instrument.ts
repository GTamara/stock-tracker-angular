export interface FinancialInstrument {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent?: number;
  volume?: number; // Добавляем объем для сортировки
  unit?: string;
  yield?: number;
  maturity?: string;
}

export type BondInstrument = FinancialInstrument & {
  yield: number;
  maturity: string;
}

export type StockInstrument = FinancialInstrument & {
  changePercent: number;
  unit?: string;
}

export enum EFinancialInstrumentCategories {
  CURRENCIES = 'currencies',
  COMMODITIES = 'commodities',
  RUSSIAN_INDICES = 'russianIndices',
  WORLD_INDICES = 'worldIndices',
  STOCKS = 'stocks',
  CRYPTO = 'crypto',
  BONDS = 'bonds',
  ETFs = 'etfs',
}

export type FinancialInstrumentKey = keyof FinancialInstrument;

export function isFinancialInstrumentKeyGuard(key: string): key is FinancialInstrumentKey {
  if (!key) {
    return false;
  }
  return [
    'symbol',
    'name',
    'price',
    'change',
    'changePercent',
    'volume',
    'unit',
    'yield',
    'maturity'
  ].includes(key);
}

export function isFinancialInstrumentCategoryGuard(
  val: string
): val is EFinancialInstrumentCategories {
  if (!val) {
    return false;
  }
  return Object
    .values(EFinancialInstrumentCategories)
    .includes(val as EFinancialInstrumentCategories);
}
