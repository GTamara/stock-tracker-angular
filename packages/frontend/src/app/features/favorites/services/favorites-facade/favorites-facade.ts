import { inject, Injectable } from '@angular/core';
import { EFinancialInstrumentCategories } from '@core/models/financial-instrument';
import { All } from '@core/models/types';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';
import { ToastService } from '@core/services/toast/toast.service';
import { convertObjectToMap } from '@lib/utils/helper-functions/convert-object-to-map';
import { ComponentStore } from '@ngrx/component-store';
import { FavoritesApiService } from '@shared/features/market-grid/services/favorites-api/favorites-api';
import { Observable, switchMap, tap } from 'rxjs';
@Injectable()
export class FavoritesFacadeService extends ComponentStore<{}> {

  private readonly priceSocketService = inject(PriceWebSocketService);
  private readonly favoritesApiService = inject(FavoritesApiService);
  private readonly toastService = inject(ToastService);

  readonly data$ = this.priceSocketService.optionalAllData$;
  readonly isLoading$ = this.priceSocketService.isLoading$;
  readonly error$ = this.priceSocketService.error$;
  readonly lastUpdatedTimestamp$ = this.priceSocketService.lastUpdatedTimestamp$;

  private readonly subscribeSymbolsWhenConnected = this.effect(() => {
    return this.priceSocketService.connectionReady$.pipe(
      tap(() => console.log('Connection is ready, resubscribing...')),
      switchMap(() => this.favoritesApiService.getFavoriteSymbols()),
      tap(symbols => {
        this.priceSocketService.subscribeSymbols(this.convertToMap(symbols));
      }),
    )
  })

  // readonly connectAndSubscribe = this.effect((trigger$: Observable<void>) => trigger$.pipe(
  //   tap(() => this.priceSocketService.connect()),
  //   switchMap(() =>
  //     this.priceSocketService.isConnectionReady$.pipe(
  //       filter(ready => ready === true),
  //       // take(1),
  //       switchMap(() => {
  //         console.log('getFavorites');
  //         return this.favoritesApiService.getFavoriteSymbols();
  //       }),
  //       tap((symbols) => {
  //         console.log('getFavorites', symbols);
  //         const symbilsMap = this.convrtToMap(symbols);
  //         this.priceSocketService.subscribeSymbols(
  //         this.convrtToMap(symbols)
  //         );
  //       }),
  //     )
  //   ),
  // ));

  connect() {
    this.priceSocketService.connect();
  }

  addSymbolToFavorite(category: EFinancialInstrumentCategories, symbol: string): Observable<void> {
    return this.favoritesApiService.addSymbolToFavorite(category, symbol);
  }

  getFavorites(): Observable<Record<EFinancialInstrumentCategories, string[]>> {
    return this.favoritesApiService.getFavoriteSymbols();
  }

  convertToMap(
    data: Record<EFinancialInstrumentCategories, string[]>
  ): Map<EFinancialInstrumentCategories, Set<string> | All> {
    return convertObjectToMap<EFinancialInstrumentCategories>(data);
  }
}
