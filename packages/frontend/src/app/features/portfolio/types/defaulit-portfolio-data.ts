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
    } catch (e: unknown) {
      localStorage.removeItem('portfolio_draft');
      if (e instanceof Error) {
        console.error(e.message);
      } else {
        console.error('Unknown error occurred');
      }
    }
  }
  return DEFAULT_PORTFOLIO;
}
