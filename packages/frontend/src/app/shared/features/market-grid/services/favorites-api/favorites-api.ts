import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EFinancialInstrumentCategories } from '../../../../../core/models/financial-instrument';
import { DeleteSymbolResponse, InstrumentDescriptor } from '../../../../../features/favorites/types/types';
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

  removeSymbolFromFavorite(instrumentDescriptor: InstrumentDescriptor): Observable<DeleteSymbolResponse> {
    return this.httpClient.delete<DeleteSymbolResponse>(
      `/api/favorites`,
      { body: instrumentDescriptor },
    );
  }

  addCategoryToFavorites(category: EFinancialInstrumentCategories): Observable<void> {
    return this.httpClient.post<void>(
      '/api/favorites/all',
      { category },
    );
  }

  removeCategoryFromFavorites(category: EFinancialInstrumentCategories): Observable<void> {
    return this.httpClient.delete<void>(
      `/api/favorites/all`,
      { body: { category } },
    );
  }
}
