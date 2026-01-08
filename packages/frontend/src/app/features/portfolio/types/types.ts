import { EFinancialInstrumentCategories } from '../../../core/models/financial-instrument';

export interface PortfolioAsset {
  symbol: string;
  category: EFinancialInstrumentCategories;
  name?: string;
  quantity: number;
  targetPercent: number;
  purchasePrice: number;
  price?: number;
  change?: number;
  changePercent?: number;
  currentPrice?: number;
}

export type Portfolio = {
  id?: string;
  name: string;
  description: string;
  createdAt?: Date;
  assets: PortfolioAsset[];
}

export interface PortfolioForm {
  name: string;
  description: string;
  assets: PortfolioAsset[];
}
export interface Metric {
  label: string;
  value: string | number;
  change?: number;
  hint?: string;
  icon?: string;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  trend?: 'up' | 'down' | 'neutral';
  error?: boolean;
}
