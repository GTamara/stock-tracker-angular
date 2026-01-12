// 1. Сначала константы (они задают имена полей)
export const ALL_FI_KEYS = {
  SYMBOL: 'symbol',
  NAME: 'name',
  PRICE: 'price',
  CHANGE: 'change',
  CHANGE_PERCENT: 'changePercent',
  VOLUME: 'volume',
  UNIT: 'unit',
  YIELD: 'yield',
  MATURITY: 'maturity',
  REGION: 'region',
  CATEGORY: 'category',
  CAPITALIZATION: 'capitalization',
} as const;

export interface Instrument {
  [ALL_FI_KEYS.SYMBOL]: string;
  [ALL_FI_KEYS.NAME]: string;
  [ALL_FI_KEYS.PRICE]: number;
  [ALL_FI_KEYS.CHANGE]: number;
  [ALL_FI_KEYS.CHANGE_PERCENT]?: number;
  [ALL_FI_KEYS.VOLUME]?: number; // Добавляем объем для сортировки
  [ALL_FI_KEYS.REGION]?: string;
  [ALL_FI_KEYS.YIELD]?: number;
  [ALL_FI_KEYS.MATURITY]?: string;
  [ALL_FI_KEYS.REGION]?: string;
  [ALL_FI_KEYS.UNIT]?: string;
  [ALL_FI_KEYS.CAPITALIZATION]?: string;
}

export type InstrumentWithCategory
  = Instrument
    & { category: EFinancialInstrumentCategories };

export type FinancialInstrumentsMap = Map<string, Instrument>;

export type FinancialInstrumentKey = keyof Instrument;

export function isFinancialInstrumentKeyGuard(key: string): key is FinancialInstrumentKey {
  if (!key) {
    return false;
  }
  return Object.values(ALL_FI_KEYS).includes(key as FinancialInstrumentKey);
}

export enum EFinancialInstrumentCategories {
  CURRENCIES = 'currencies',
  COMMODITIES = 'commodities',
  RUSSIAN_INDEXES = 'russianIndexes',
  WORLD_INDICES = 'worldIndices',
  STOCKS = 'stocks',
  CRYPTO = 'crypto',
  BONDS = 'bonds',
  ETFs = 'etfs',
}

export function isFinancialInstrumentCategoryGuard(
  val: unknown
): val is EFinancialInstrumentCategories {
  if (!val) {
    return false;
  }
  return Object
    .values(EFinancialInstrumentCategories)
    .includes(val as EFinancialInstrumentCategories);
}
