import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Portfolio } from '../../../portfolio/types/types';
import { Observable, of } from 'rxjs';
import { MOCK_PORTFOLIO_ASSETS } from '../../../portfolio/types/mock-data';

type PortfolioResponse = {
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

  savePortfolio(portfolio: Portfolio): Observable<PortfolioResponse> {
    return this.httpClient.put<PortfolioResponse>('/api/portfolio', portfolio);
  }

  getPortfolio(): Observable<PortfolioResponse> {
    return this.httpClient.get<PortfolioResponse>('/api/portfolio');
    // return of({
    //   id: '1',
    //   name: 'My Portfolio',
    //   description: 'This is my portfolio',
    //   createdAt: new Date(),
    //   assets: MOCK_PORTFOLIO_ASSETS,
    // });
  }
}


