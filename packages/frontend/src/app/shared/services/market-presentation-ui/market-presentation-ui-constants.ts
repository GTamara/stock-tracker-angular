import { EMarkets } from '@core/models/financial-instrument';

export const MARKET_PRESENTATION_COLORS_LIGHT: Readonly<Record<EMarkets, string>> = Object.freeze({
  [EMarkets.STOCKS]: '#e91e63',
  [EMarkets.CURRENCIES]: '#3f51b5',
  [EMarkets.COMMODITIES]: '#00bcd4',
  [EMarkets.RUSSIAN_INDEXES]: '#4caf50',
  [EMarkets.WORLD_INDICES]: '#ff9800',
  [EMarkets.CRYPTO]: '#2196f3',
  [EMarkets.BONDS]: '#ff5722',
  [EMarkets.ETFs]: '#9c27b0',
  // '#795548',
  // '#607d8b',
  // '#e91e63',
  // '#009688',
  // '#8bc34a'
});

export const MARKET_PRESENTATION_COLORS_DARK: Readonly<Record<EMarkets, string>> = Object.freeze({
  [EMarkets.STOCKS]: '#55c8f3',
  [EMarkets.CURRENCIES]: '#f7d569',
  [EMarkets.COMMODITIES]: '#f57de0',
  [EMarkets.RUSSIAN_INDEXES]: '#2cfe6e',
  [EMarkets.WORLD_INDICES]: '#b388f5',
  [EMarkets.CRYPTO]: '#ff7d5e',
  [EMarkets.BONDS]: '#f7b096',
  [EMarkets.ETFs]: '#02e2cc',
  // '#ee5487',
  // '#aff65e'
 });

 export const MARKET_PRESENTATION_ICONS: Readonly<Record<EMarkets, string>> = Object.freeze({
  [EMarkets.STOCKS]: 'trending_up',
  [EMarkets.CURRENCIES]: 'currency_exchange',
  [EMarkets.COMMODITIES]: 'local_gas_station',
  [EMarkets.RUSSIAN_INDEXES]: 'landscape',
  [EMarkets.WORLD_INDICES]: 'public',
  [EMarkets.CRYPTO]: 'currency_bitcoin',
  [EMarkets.BONDS]: 'savings',
  [EMarkets.ETFs]: 'pie_chart',
 });
