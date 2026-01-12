import { EFinancialInstrumentCategories, InstrumentWithCategory } from '../../../core/models/financial-instrument';
import { ALL_FI_KEYS } from '../../../core/models/financial-instrument';
import { PortfolioAsset } from './types';

// Моковые данные для автодополнения
export const MOCK_INSTRUMENTS: InstrumentWithCategory[] = [
  {
    symbol: 'GAZP',
    name: 'Gazprom',
    [ALL_FI_KEYS.PRICE]: 180.50,
    change: 0.023,
    changePercent: 4.2,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.STOCKS,
  },
  {
    symbol: 'SBER',
    name: 'Sberbank',
    [ALL_FI_KEYS.PRICE]: 275.30,
    change: 0.015,
    changePercent: 3.8,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.STOCKS,
  },
  {
    symbol: 'YNDX',
    name: 'Yandex',
    [ALL_FI_KEYS.PRICE]: 2850.75,
    change: -0.008,
    changePercent: 1.2,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.STOCKS
  },
  {
    symbol: 'VTBR',
    name: 'VTB Bank',
    [ALL_FI_KEYS.PRICE]: 0.025,
    change: 0.005,
    changePercent: 650,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.BONDS
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    [ALL_FI_KEYS.PRICE]: 4500000,
    change: 0.045,
    changePercent: 0.88,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.CRYPTO,
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    [ALL_FI_KEYS.PRICE]: 240000,
    change: 0.032,
    changePercent: 0.29,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.CRYPTO,
  },
  {
    symbol: 'SU26238',
    name: 'OFZ 26238',
    [ALL_FI_KEYS.PRICE]: 1005.20,
    change: 0.001,
    changePercent: 0.5,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.CRYPTO,
  },
  {
    symbol: 'BRENT',
    name: 'Brent Oil',
    [ALL_FI_KEYS.PRICE]: 85.30,
    change: -0.012,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.COMMODITIES
  },
  {
    symbol: 'GOLD',
    name: 'Gold',
    [ALL_FI_KEYS.PRICE]: 6400,
    change: 0.008,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.COMMODITIES,
  },
  {
    symbol: 'USD',
    name: 'US Dollar',
    [ALL_FI_KEYS.PRICE]: 92.50,
    change: 0.002,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.CURRENCIES,
  },
  {
    symbol: 'EUR',
    name: 'Euro',
    [ALL_FI_KEYS.PRICE]: 98.20,
    change: -0.003,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.CURRENCIES
  },
  {
    symbol: 'IMOEX',
    name: 'MOEX Index',
    [ALL_FI_KEYS.PRICE]: 3200.45,
    change: 0.018,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.RUSSIAN_INDEXES,
  },
  {
    symbol: 'RTSI',
    name: 'RTS Index',
    [ALL_FI_KEYS.PRICE]: 1100.75,
    change: 0.021,
    [ALL_FI_KEYS.CATEGORY]: EFinancialInstrumentCategories.RUSSIAN_INDEXES,
  }
];

export const MOCK_PORTFOLIO_ASSETS: PortfolioAsset[] = [
  { symbol: 'GAZP', category: EFinancialInstrumentCategories.STOCKS, quantity: 100, targetPercent: 30, purchasePrice: 175.50 },
  { symbol: 'SBER', category: EFinancialInstrumentCategories.STOCKS, quantity: 50, targetPercent: 25, purchasePrice: 270.00 },
  { symbol: 'YNDX', category: EFinancialInstrumentCategories.STOCKS, quantity: 10, targetPercent: 5, purchasePrice: 2850.75 },
  { symbol: 'BTC', category: EFinancialInstrumentCategories.CRYPTO, quantity: 0.1, targetPercent: 20, purchasePrice: 4200000 },
  { symbol: 'GOLD', category: EFinancialInstrumentCategories.COMMODITIES, quantity: 10, targetPercent: 20, purchasePrice: 6500 },
];
