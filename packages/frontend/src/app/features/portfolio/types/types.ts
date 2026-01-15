import { EFinancialInstrumentCategories, Instrument } from '../../../core/models/financial-instrument';

export interface PortfolioAsset {
  instrument: Instrument;
  category?: EFinancialInstrumentCategories;
  name?: string;
  quantity: number;
  targetPercent: number;
  purchasePrice: number;
  change?: number; // TODO: убрать
  changePercent?: number; // TODO: убрать
}

export type Portfolio = {
  id?: string;
  name: string;
  description: string;
  createdAt?: Date;
  riskLevel: number;
  assets: PortfolioAsset[];
}

export interface PortfolioForm {
  name: string;
  description: string;
  assets: PortfolioAsset[];
}
export interface PortfolioInstrument {
  name: string;
  category: EFinancialInstrumentCategories;
  symbol: string;
}
