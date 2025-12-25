import { inject, Injectable } from '@angular/core';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { ComponentStore } from '@ngrx/component-store';
import { catchError, EMPTY, Observable, switchMap, tap } from 'rxjs';
import { EFinancialInstrumentCategories } from '../../../../core/models/financial-instrument';
import { FavoritesApiService } from '../../../shared/shared-services/favorites-api/favorites-api';
import { convertObjectToMap } from '../../../../lib/utils/helper-functions/convert-object-to-map';
import { All } from '../../../../core/models/types';
import { DeleteSymbolResponse, InstrumentDescriptor } from '../../types/types';
import { ToastService } from '../../../../core/toast/toast.service';

@Injectable()
export class FavoritesFacadeService extends ComponentStore<{}> {

  private readonly priceSocketService = inject(PriceWebSocketService);
  private readonly favoritesApiService = inject(FavoritesApiService);
  private readonly toastService = inject(ToastService);

  readonly data$ = this.priceSocketService.allData$;
  readonly isLoading$ = this.priceSocketService.isLoading$;
  readonly error$ = this.priceSocketService.error$;
  readonly lastUpdatedTimestamp$ = this.priceSocketService.lastUpdatedTimestamp$;

  private readonly subscribeSymbolsWhenConnected = this.effect(() => {
    return this.priceSocketService.connectionReady$.pipe(
      tap(() => console.log('Connection is ready, resubscribing...')),
      switchMap(() => this.favoritesApiService.getFavoriteSymbols()),
      tap(symbols => {
        this.priceSocketService.subscribeSymbols(this.convrtToMap(symbols));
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

  convrtToMap(
    data: Record<EFinancialInstrumentCategories, string[]>
  ): Map<EFinancialInstrumentCategories, Set<string> | All> {
    return convertObjectToMap<EFinancialInstrumentCategories>(data);
  }
}
