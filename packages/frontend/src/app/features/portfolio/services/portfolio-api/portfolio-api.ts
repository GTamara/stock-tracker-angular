import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { FormPortfolio, Portfolio } from '../../../portfolio/types/types';
import { Observable } from 'rxjs';
import { Instrument } from '@core/models/financial-instrument';

export type AssetsBackendModel = {
  instrument: Instrument;
  purchasePrice: number;
  quantity: number;
  targetPercent: number;
}

type PortfolioResponseBackendModel = {
  portfolio: Portfolio,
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

  savePortfolio(portfolio: FormPortfolio): Observable<PortfolioResponseBackendModel> {
    return this.httpClient.put<PortfolioResponseBackendModel>('/api/portfolio', portfolio);
  }

  getPortfolio(): Observable<PortfolioResponseBackendModel> {
    return this.httpClient.get<PortfolioResponseBackendModel>('/api/portfolio');
  }
}


