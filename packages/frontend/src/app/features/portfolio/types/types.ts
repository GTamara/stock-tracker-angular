import { EFinancialInstrumentCategories, Instrument } from '@core/models/financial-instrument';
export interface InstrumentRef {
  symbol: string;
  name: string;
  category: EFinancialInstrumentCategories;
}

// 1. Данные о владении активом
export type AssetHolding = {
  quantity: number;      // Количество единиц
  targetPercent: number; // Целевой процент в портфеле
  purchasePrice: number; // Цена покупки
}
export interface LiveAsset extends AssetHolding { // "Живой" с ценами
  instrument: Instrument;
}

export interface StaticAsset extends AssetHolding { // Статический, без цен
  instrument: InstrumentRef;
}

export type Portfolio = {
  id?: string;
  name: string;
  description: string;
  createdAt?: Date;
  riskLevel: number;
  assets: LiveAsset[];
}

export type FormPortfolio = {
  name: string;
  description: string;
  assets: StaticAsset[];
}

