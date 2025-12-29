import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Portfolio } from '../../../portfolio/types/types';
import { Observable, of } from 'rxjs';
import { MOCK_PORTFOLIO_ASSETS } from '../../../portfolio/types/mock-data';

@Injectable({
  providedIn: 'root',
})
export class PortfolioApiService {

  private readonly httpClient = inject(HttpClient);

  createPortfolio(portfolio: Portfolio): void {
    this.httpClient.post('/api/portfolio', portfolio);
  }

  updatePortfolio(portfolio: Partial<Portfolio>) {
    this.httpClient.put('/api/portfolio', portfolio);
  }

  getPortfolio(): Observable<Portfolio> {
    // return this.httpClient.get<Portfolio>('/api/portfolio');
    return of({
      id: '1',
      title: 'My Portfolio',
      description: 'This is my portfolio',
      createdAt: new Date(),
      assets: MOCK_PORTFOLIO_ASSETS,
    });
  }
}


