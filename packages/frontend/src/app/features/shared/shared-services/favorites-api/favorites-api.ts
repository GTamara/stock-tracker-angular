import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EFinancialInstrumentCategories } from '../../../../core/models/financial-instrument';

@Injectable({
  providedIn: 'root',
})
export class FavoritesApiService {

  private readonly httpClient = inject(HttpClient);

  getFavoriteSymbols(): Observable<Record<string, string[]>> {
    return this.httpClient.get<Record<string, string[]>>(
      '/api/favorites'
    );
  }

  addSymbolToFavorite(category: EFinancialInstrumentCategories, symbol: string): Observable<void> {
    console.log('setSymbolFavorite', category, symbol);
    return this.httpClient.post<void>(
      '/api/favorites',
      { category, symbol },
    );
  }

  setSymbolUnfavorite(category: EFinancialInstrumentCategories, symbol: string): Observable<void> {
    return this.httpClient.delete<void>(
      `/api/favorites/${category}/${symbol}`
    );
  }

  setCategoryFavorite(category: EFinancialInstrumentCategories): Observable<void> {
    return this.httpClient.post<void>(
      '/api/favorites',
      { category, symbol:'all' },
    );
  }
}
