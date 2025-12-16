import { inject, Injectable } from '@angular/core';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { filter, first, Observable, switchMap, take, tap, timeout } from 'rxjs';
import { ComponentStore } from '@ngrx/component-store';

@Injectable()
export class DashboardFacadeService extends ComponentStore<{}> {

  private readonly priceWebSocketService = inject(PriceWebSocketService);

  readonly stocks$ = this.priceWebSocketService.stocks$;
  readonly currencies$ = this.priceWebSocketService.currencies$;
  readonly commodities$ = this.priceWebSocketService.commodities$;
  readonly russianIndices$ = this.priceWebSocketService.russianIndices$;
  readonly worldIndices$ = this.priceWebSocketService.worldIndices$;
  readonly crypto$ = this.priceWebSocketService.crypto$;
  readonly bonds$ = this.priceWebSocketService.bonds$;
  readonly etfs$ = this.priceWebSocketService.etfs$;
  readonly isLoading$ = this.priceWebSocketService.isLoading$;

  readonly connectAndSubscribe = this.effect((trigger$: Observable<void>) => trigger$.pipe(
     tap(() => console.log('1. connect()', Date.now())),
    tap(() => this.priceWebSocketService.connect()),
    tap(() => console.log('2. switching', Date.now())),
    switchMap(() =>

      this.priceWebSocketService.isConnectionReady$.pipe(
        tap(() => console.log('3. inside switchMap', Date.now())),
        // Фильтруем только true
        filter(ready => ready === true),
        // Берём первый true
        take(1),
        // Подписываемся внутри
        tap(() => {
          console.log('2. Ready! Subscribing...');
          this.priceWebSocketService.subscribeAllCategories();
        }),
      )
    )
  ));
}
