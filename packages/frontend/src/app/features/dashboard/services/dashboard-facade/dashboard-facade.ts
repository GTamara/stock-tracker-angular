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
  readonly russianIndexes$ = this.priceWebSocketService.russianIndexes$;
  readonly worldIndices$ = this.priceWebSocketService.worldIndices$;
  readonly crypto$ = this.priceWebSocketService.crypto$;
  readonly bonds$ = this.priceWebSocketService.bonds$;
  readonly etfs$ = this.priceWebSocketService.etfs$;
  readonly isLoading$ = this.priceWebSocketService.isLoading$;

  readonly connectAndSubscribe = this.effect((trigger$: Observable<void>) => trigger$.pipe(
    tap(() => this.priceWebSocketService.connect()),
    switchMap(() =>
      this.priceWebSocketService.connectionReady$.pipe(
        // filter(ready => ready === true),
        // take(1),
        tap(() => this.priceWebSocketService.subscribeAllCategories()),
      )
    ),
  ));
}
