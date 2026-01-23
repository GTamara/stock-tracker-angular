import { EMarkets } from '@core/models/financial-instrument';

export const MARKET_PRESENTATION_COLORS_LIGHT: Readonly<Record<EMarkets, string>> = {
  [EMarkets.STOCKS]: '#e91e63',
  [EMarkets.CURRENCIES]: '#3f51b5',
  [EMarkets.COMMODITIES]: '#00bcd4',
  [EMarkets.RUSSIAN_INDEXES]: '#4caf50',
  [EMarkets.WORLD_INDEXES]: '#ff9800',
  [EMarkets.CRYPTO]: '#2196f3',
  [EMarkets.BONDS]: '#ff5722',
  [EMarkets.ETFs]: '#9c27b0',
  // '#795548',
  // '#607d8b',
  // '#e91e63',
  // '#009688',
  // '#8bc34a'
} as const;

export const MARKET_PRESENTATION_COLORS_DARK: Readonly<Record<EMarkets, string>> = {
  [EMarkets.STOCKS]: '#55c8f3',
  [EMarkets.CURRENCIES]: '#f7d569',
  [EMarkets.COMMODITIES]: '#f57de0',
  [EMarkets.RUSSIAN_INDEXES]: '#2cfe6e',
  [EMarkets.WORLD_INDEXES]: '#b388f5',
  [EMarkets.CRYPTO]: '#ff7d5e',
  [EMarkets.BONDS]: '#f7b096',
  [EMarkets.ETFs]: '#02e2cc',
  // '#ee5487',
  // '#aff65e'
} as const;

export const MARKET_PRESENTATION_ICONS: Readonly<Record<EMarkets, string>> = {
  [EMarkets.STOCKS]: 'trending_up',
  [EMarkets.CURRENCIES]: 'currency_exchange',
  [EMarkets.COMMODITIES]: 'agriculture',  // 'local_gas_station'
  [EMarkets.RUSSIAN_INDEXES]: 'landscape',
  [EMarkets.WORLD_INDEXES]: 'public',
  [EMarkets.CRYPTO]: 'currency_bitcoin',
  [EMarkets.BONDS]: 'savings',
  [EMarkets.ETFs]: 'pie_chart',
} as const;

export const MARKET_PRESENTATION_SHORT_TITLES: Readonly<Record<EMarkets, string>> = {
  [EMarkets.STOCKS]: 'marketType.short.stocks',
  [EMarkets.CURRENCIES]: 'marketType.short.currencies',
  [EMarkets.COMMODITIES]: 'marketType.short.commodities',
  [EMarkets.RUSSIAN_INDEXES]: 'marketType.short.russianIndices',
  [EMarkets.WORLD_INDEXES]: 'marketType.short.worldIndices',
  [EMarkets.CRYPTO]: 'marketType.short.crypto',
  [EMarkets.BONDS]: 'marketType.short.bonds',
  [EMarkets.ETFs]: 'marketType.short.etfs',
} as const;
