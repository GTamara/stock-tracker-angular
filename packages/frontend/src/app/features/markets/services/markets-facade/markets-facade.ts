import { inject, Injectable } from '@angular/core';
import { EFinancialInstrumentCategories } from '../../../../core/models/financial-instrument';
import { ActivatedRoute, NavigationStart, NavigationEnd, Router } from '@angular/router';
import { catchError, debounceTime, distinctUntilChanged, EMPTY, filter, map, Observable, switchMap, tap } from 'rxjs';
import { ETabTypes, isTabTypeGuard } from '../../types';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { RequestedDataSubscriptionService } from '../requested-data-subscriptions/requested-data-subscriptions';
import { ComponentStore } from '@ngrx/component-store';

@Injectable()
export class MarketsFacadeService extends ComponentStore<{}> {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router)
  private readonly requestedDataSubscriptionService = inject(RequestedDataSubscriptionService);

  private readonly socketService = inject(PriceWebSocketService);

  currentTab$: Observable<ETabTypes> = (this.route.firstChild?.paramMap || this.route.paramMap).pipe(
    map(params => params.get('type')),
    filter(tab => tab !== null),
    filter(isTabTypeGuard),
    debounceTime(50),
    distinctUntilChanged(),
  );

  data$ = this.currentTab$.pipe(
    switchMap(tab => {
      const category = this.getCategoryByTabType(tab);
      return this.socketService.allData$.pipe(
        map(data => {
          console.log('DATA', data);
          const x = data[category];
          return data[category];
        }),
      );
    })
  )

  constructor() {
    super({});
  }

  private readonly handleTabExit = this.effect(() => this.router.events.pipe(
    filter(event => event instanceof NavigationStart),
    switchMap(() => {
      return (this.route.firstChild?.paramMap || this.route.paramMap).pipe(
        map(params => params.get('type')),
        filter(tab => tab !== null),
        filter(isTabTypeGuard),
        tap(tab => this.socketService.unsubscribeAllCategories()),
        catchError(error => {
          console.error('Navigation handling error:', error);
          return EMPTY;
        })
      );
    }),
  ));

  private readonly handleTabEntry = this.effect(() => this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    switchMap(() => {
      return (this.route.firstChild?.paramMap || this.route.paramMap).pipe(
        map(params => params.get('type')),
        filter(tab => tab !== null),
        filter(isTabTypeGuard),
        tap(tab => this.socketService.subscribeCategories([this.getCategoryByTabType(tab)])),
        catchError(error => {
          console.error('Navigation handling error:', error);
          return EMPTY;
        })
      );
    })
  ));

  connect() {
    this.socketService.connect();
  }

  getCategoryByTabType(tab: ETabTypes): EFinancialInstrumentCategories {
    switch (tab) {
      case ETabTypes.STOCKS:
        return EFinancialInstrumentCategories.STOCKS;
      case ETabTypes.CURRENCIES:
        return EFinancialInstrumentCategories.CURRENCIES;
      case ETabTypes.COMMODITIES:
        return EFinancialInstrumentCategories.COMMODITIES;
      case ETabTypes.RUSSIAN_INDICES:
        return EFinancialInstrumentCategories.RUSSIAN_INDICES;
      case ETabTypes.WORLD_INDICES:
        return EFinancialInstrumentCategories.WORLD_INDICES;
      case ETabTypes.CRYPTO:
        return EFinancialInstrumentCategories.CRYPTO;
      case ETabTypes.ETFs:
        return EFinancialInstrumentCategories.ETFs;
      case ETabTypes.BONDS:
        return EFinancialInstrumentCategories.BONDS;
    }
  }

  subscribeCategories(categories: EFinancialInstrumentCategories[]) {
    this.socketService.subscribeCategories(categories);
  }

  readonly startMarketFeed = this.effect((
    trigger$: Observable<void>
  ) => {
    return trigger$.pipe(
      tap(() => this.socketService.connect()),
      switchMap(() => this.socketService.isConnectionReady$.pipe(
        switchMap(() => this.currentTab$.pipe(
          filter(isTabTypeGuard),
          map(tab => {
            const category = this.getCategoryByTabType(tab);
            return [category];
          }),
        ))
      )),
      tap((categories) => {
        this.socketService.subscribeCategories(categories)
      }),
      catchError(error => {
        console.error('Subscription error:', error);
        return EMPTY;
      })
    );
  });

  // readonly unsubscribeBeforeTabChange$ = this.currentTab$.pipe(
  //   pairwise(),
  //   tap(([prev, curr]) => {
  //     if (prev && prev !== curr) {
  //       const prevCategory = this.getCategoryByTabType(prev);
  //       this.socketService.unsubscribeAllCategories();
  //     }
  //   }),
  //   map(([_, curr]) => curr)
  // );

  // readonly handleRawSocketMessages = this.effect<PriceMessage>(messages$ => {
  //   return messages$.pipe(
  //     // tap(message => this.handleMessage(message))
  //   );
  // });
}
