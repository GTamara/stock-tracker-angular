export enum ETabTypes {
  CURRENCIES = 'currencies',
  COMMODITIES = 'commodities',
  RUSSIAN_INDEXES = 'russian-indexes',
  WORLD_INDEXES = 'world-indexes',
  STOCKS = 'stocks',
  CRYPTO = 'crypto',
  BONDS = 'bonds',
  ETFs = 'etfs',
}

export function isTabTypeGuard(tabType: string | null): tabType is ETabTypes {
  if (tabType === null) return false;

  const validTypes = new Set(Object.values(ETabTypes));
  return validTypes.has(tabType as ETabTypes);
}
