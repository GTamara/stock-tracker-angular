import { Portfolio } from './types';

export const DEFAULT_PORTFOLIO: Portfolio = {
  id: Math.random().toString(),
  name: 'My Investment Portfolio',
  description: 'Long-term growth portfolio with tech focus',
  assets: [],
  createdAt: new Date(),
  riskLevel: 50,
};

export const getPortfolioData = (): Portfolio => {
  const savedDraft = localStorage.getItem('portfolio_draft');
  if (savedDraft) {
    try {
      return JSON.parse(savedDraft);
    } catch (e: any) {
      localStorage.removeItem('portfolio_draft');
      console.error(e.message);
    }
  }
  return DEFAULT_PORTFOLIO;
}
