import { EFinancialInstrumentCategories } from '../../core/models/financial-instrument';

export enum ETabTypes {
  CURRENCIES = 'currencies',
  COMMODITIES = 'commodities',
  RUSSIAN_INDICES = 'russian-indices',
  WORLD_INDICES = 'world-indices',
  STOCKS = 'stocks',
  CRYPTO = 'crypto',
  BONDS = 'bonds',
  ETFs = 'etfs',
}

export type RequestedDataSubscriptionState = {
  categories: Set<EFinancialInstrumentCategories>;
  symbols: Map<EFinancialInstrumentCategories, Set<string>>; // Категория → Символы
}

export function isTabTypeGuard(tabType: string | null): tabType is ETabTypes {
  if (tabType === null) return false;

  const validTypes = new Set(Object.values(ETabTypes));
  return validTypes.has(tabType as ETabTypes);
}
