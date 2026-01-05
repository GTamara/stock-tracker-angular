import { inject, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { FavoritesApiService } from '../favorites-api/favorites-api';
import { catchError, EMPTY, map, Observable, switchMap, tap } from 'rxjs';
import { PriceWebSocketService } from '../../../../../core/services/websocket/price-websocket';
import { EFinancialInstrumentCategories } from '../../../../../core/models/financial-instrument';
import { ToastService } from '../../../../../core/toast/toast.service';
import { DeleteSymbolResponse, InstrumentDescriptor } from '../../../../../features/favorites/types/types';

@Injectable()
export class FavoritesStoreService extends ComponentStore<{}> {

  favoritesApiService = inject(FavoritesApiService);
  priceSocketService = inject(PriceWebSocketService);
  toastService = inject(ToastService);

  addSymbolToFavorite = this.effect<{
    category: EFinancialInstrumentCategories,
    symbol: string
  }>(params$ => params$.pipe(
    switchMap(({ category, symbol }) => {
      return this.favoritesApiService.addSymbolToFavorite(category, symbol);
    }),
  ));

  readonly removeSymbolFromFavorite =
    this.effect((instrumentDescriptor$: Observable<InstrumentDescriptor>) => {
      return instrumentDescriptor$.pipe(
        switchMap(instrumentDescriptor => {
          return this.favoritesApiService.removeSymbolFromFavorite(instrumentDescriptor).pipe(
            catchError(() => {
              this.toastService.showError('Failed to delete symbol');
              return EMPTY;
            }),
          );
        }),
        tap((response: DeleteSymbolResponse) => {
          const { category, symbol } = response.deletedSymbolDescriptor;
          const deletedSymbolMap = new Map([
            [category, new Set([symbol])],
          ]);
          this.priceSocketService.unsubscribeSymbols(deletedSymbolMap);
        }),
      );
    });

  getFavoritesByCategory (category: EFinancialInstrumentCategories): Observable<string[]> {
    return this.favoritesApiService.getFavoriteSymbols().pipe(
      tap(x => console.log('getFavoritesByCategory', x)),
      map(favorites => favorites[category] ?? []),
      tap(x => console.log('category', category)),
    );
  }

  readonly addCategoryToFavorites =
    this.effect<EFinancialInstrumentCategories>(category$ => {
      return category$.pipe(
        switchMap(category => {
          return this.favoritesApiService.addCategoryToFavorites(category);
        }),
      );
    }
  );

  readonly removeCategoryFromFavorites =
    this.effect<EFinancialInstrumentCategories>(category$ => {
      return category$.pipe(
        switchMap(category => {
          return this.favoritesApiService.removeCategoryFromFavorites(category);
        }),
      );
    }
  );

  // removeCategoryFromFavorites (category: EFinancialInstrumentCategories): Observable<void> {
  //   return this.favoritesApiService.removeCategoryFromFavorites(category);
  // }
}
