import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Portfolio } from '../../../portfolio/types/types';
import { Observable } from 'rxjs';
import { EFinancialInstrumentCategories } from '@core/models/financial-instrument';

export type PortfolioAssetsResponse = {
  category: EFinancialInstrumentCategories;
  name: string;
  purchasePrice: number;
  quantity: number;
  symbol: string;
  targetPercent: number;
}

type PortfolioResponse = {
  portfolio: {
    id?: string | undefined;
    name: string;
    description: string;
    createdAt?: Date | undefined;
    riskLevel: number;
    assets: PortfolioAssetsResponse[];
},
  success: boolean,
  error?: string,
}

@Injectable({
  providedIn: 'root',
})
export class PortfolioApiService {

  private readonly httpClient = inject(HttpClient);

  createPortfolio(portfolio: Portfolio): void {
    this.httpClient.post('/api/portfolio', portfolio);
  }

  savePortfolio(portfolio: Portfolio): Observable<PortfolioResponse> {
    return this.httpClient.put<PortfolioResponse>('/api/portfolio', portfolio);
  }

  getPortfolio(): Observable<PortfolioResponse> {
    return this.httpClient.get<PortfolioResponse>('/api/portfolio');
  }
}


