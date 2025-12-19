import { inject, Injectable } from '@angular/core';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { ComponentStore } from '@ngrx/component-store';
import { filter, Observable, switchMap, take, tap } from 'rxjs';
import { EFinancialInstrumentCategories } from '../../../../core/models/financial-instrument';

@Injectable()
export class FavoritesFacadeService extends ComponentStore<{}> {

  priceSocketService = inject(PriceWebSocketService);

  readonly data$ = this.priceSocketService.allData$;
  readonly isLoading$ = this.priceSocketService.isLoading$;
  readonly error$ = this.priceSocketService.error$;

  readonly connectAndSubscribe = this.effect((trigger$: Observable<void>) => trigger$.pipe(
    tap(() => this.priceSocketService.connect()),
    switchMap(() =>
      this.priceSocketService.isConnectionReady$.pipe(
        filter(ready => ready === true),
        take(1),
        tap(() => this.priceSocketService.subscribeSymbols(new Map([
          [EFinancialInstrumentCategories.STOCKS, new Set(['SBER', 'GAZP', ]) ]
        ]))),
      )
    ),
  ));

}
