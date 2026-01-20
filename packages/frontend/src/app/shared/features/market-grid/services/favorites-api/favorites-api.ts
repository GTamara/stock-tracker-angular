import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EMarkets } from '@core/models/financial-instrument';
import { DeleteSymbolResponse, InstrumentDescriptor } from '@features/favorites/types/types';
import { Observable } from 'rxjs';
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

  addSymbolToFavorite(category: EMarkets, symbol: string): Observable<void> {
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

  addCategoryToFavorites(category: EMarkets): Observable<void> {
    return this.httpClient.post<void>(
      '/api/favorites/all',
      { category },
    );
  }

  removeCategoryFromFavorites(category: EMarkets): Observable<void> {
    return this.httpClient.delete<void>(
      `/api/favorites/all`,
      { body: { category } },
    );
  }
}
