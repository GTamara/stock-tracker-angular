import { inject, Injectable } from '@angular/core';
import { EMarkets } from '@core/models/financial-instrument';
import { All } from '@core/models/types';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';
import { ToastService } from '@core/services/toast/toast.service';
import { convertObjectToMap } from '@lib/utils/helper-functions/convert-object-to-map';
import { ComponentStore } from '@ngrx/component-store';
import { FavoritesApiService } from '@shared/features/market-grid/services/favorites-api/favorites-api';
import { Observable, switchMap, tap } from 'rxjs';

type State = Record<string, never>;
@Injectable()
export class FavoritesFacadeService extends ComponentStore<State> {

  private readonly priceSocketService = inject(PriceWebSocketService);
  private readonly favoritesApiService = inject(FavoritesApiService);
  private readonly toastService = inject(ToastService);

  readonly data$ = this.priceSocketService.optionalAllData$;
  readonly isLoading$ = this.priceSocketService.isWSLoading$;
  readonly error$ = this.priceSocketService.error$;
  readonly lastUpdatedTimestamp$ = this.priceSocketService.lastUpdatedTimestamp$;

  private readonly subscribeSymbolsWhenConnected = this.effect(() => {
    return this.priceSocketService.connectionReady$.pipe(
      switchMap(() => this.favoritesApiService.getFavoriteSymbols()),
      tap(symbols => {
        this.priceSocketService.subscribeSymbols(this.convertToMap(symbols));
      }),
    )
  });

  connect() {
    this.priceSocketService.connect();
  }

  addSymbolToFavorite(category: EMarkets, symbol: string): Observable<void> {
    return this.favoritesApiService.addSymbolToFavorite(category, symbol);
  }

  getFavorites(): Observable<Record<EMarkets, string[]>> {
    return this.favoritesApiService.getFavoriteSymbols();
  }

  convertToMap(
    data: Record<EMarkets, string[]>
  ): Map<EMarkets, Set<string> | All> {
    return convertObjectToMap<EMarkets>(data);
  }
}
