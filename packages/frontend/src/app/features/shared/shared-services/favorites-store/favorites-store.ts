import { inject, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { FavoritesApiService } from '../favorites-api/favorites-api';
import { map, switchMap } from 'rxjs';
import { EFinancialInstrumentCategories } from '../../../../core/models/financial-instrument';

@Injectable({
  providedIn: 'root',
})
export class FavoritesStoreService extends ComponentStore<{}> {

  favoritesApiService = inject(FavoritesApiService);

  addSymbolToFavorite = this.effect<{
    category: EFinancialInstrumentCategories,
    symbol: string
  }>(params$ => params$.pipe(
      switchMap(({ category, symbol }) => {
        return this.favoritesApiService.addSymbolToFavorite(category, symbol);
      }),
    )
  );
}
