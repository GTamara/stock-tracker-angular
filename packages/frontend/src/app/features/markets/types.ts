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
