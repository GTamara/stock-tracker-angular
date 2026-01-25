import { inject, Injectable } from '@angular/core';
import { Observable, switchMap, tap } from 'rxjs';
import { ComponentStore } from '@ngrx/component-store';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';

type State = Record<string, never>;
@Injectable()
export class DashboardFacadeService extends ComponentStore<State> {

  private readonly priceWSService = inject(PriceWebSocketService);

  readonly stocks$ = this.priceWSService.stocks$;
  readonly currencies$ = this.priceWSService.currencies$;
  readonly commodities$ = this.priceWSService.commodities$;
  readonly russianIndexes$ = this.priceWSService.russianIndexes$;
  readonly worldIndices$ = this.priceWSService.worldIndices$;
  readonly crypto$ = this.priceWSService.crypto$;
  readonly bonds$ = this.priceWSService.bonds$;
  readonly etfs$ = this.priceWSService.etfs$;
  readonly isLoading$ = this.priceWSService.isWSLoading$;

  readonly connectAndSubscribe = this.effect((trigger$: Observable<void>) => trigger$.pipe(
    tap(() => this.priceWSService.connect()),
    switchMap(() =>
      this.priceWSService.connectionReady$.pipe(
        // filter(ready => ready === true),
        // take(1),
        tap(() => this.priceWSService.subscribeAllCategories()),
      )
    ),
  ));
}
