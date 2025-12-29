
export interface PortfolioAsset {
  symbol: string;
  quantity: number;
  targetPercent: number;
  purchasePrice: number;
}

export type Portfolio = {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  assets: PortfolioAsset[];
}

export interface PortfolioForm {
  name: string;
  description: string;
  assets: PortfolioAsset[];
}

export interface ChartAsset {
  symbol: string;
  targetPercent: number;
}

export interface Metric {
  label: string;
  value: string | number;
  hint?: string;
  icon?: string;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  trend?: 'up' | 'down' | 'neutral';
  error?: boolean;
}
