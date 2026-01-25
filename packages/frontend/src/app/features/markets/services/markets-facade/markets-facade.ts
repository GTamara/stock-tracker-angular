import { inject, Injectable } from '@angular/core';
import { ActivatedRoute, NavigationStart, NavigationEnd, Router } from '@angular/router';
import { catchError, debounceTime, distinctUntilChanged, EMPTY, filter, map, Observable, switchMap, tap } from 'rxjs';
import { ETabTypes, isTabTypeGuard } from '../../types';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { ComponentStore } from '@ngrx/component-store';
import { CATEGORY_URL_PARAMETER } from '@routing/constants';
import { EMarkets } from '@core/models/financial-instrument';

type State = Record<string, never>;

@Injectable()
export class MarketsFacadeService extends ComponentStore<State> {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router)

  private readonly socketService = inject(PriceWebSocketService);
  private readonly favoritesApiService = inject(PriceWebSocketService);

  readonly lastUpdatedTimestamp$ = this.socketService.lastUpdatedTimestamp$;

  readonly currentTab$: Observable<ETabTypes> = (this.route.firstChild?.paramMap || this.route.paramMap).pipe(
    map(params => params.get(CATEGORY_URL_PARAMETER)),
    filter(isTabTypeGuard),
    debounceTime(50),
    distinctUntilChanged(),
  );

  readonly data$ = this.currentTab$.pipe(
    switchMap(tab => {
      const category = this.mapUrlParamToCategory(tab);
      return this.socketService.optionalAllData$.pipe(
        map(data => data[category]),
      );
    })
  )

  readonly category$ = this.currentTab$.pipe(
    map(tab => this.mapUrlParamToCategory(tab)),
  );

  private readonly handleTabExit = this.effect(() => this.router.events.pipe(
    filter(event => event instanceof NavigationStart),
    switchMap(() => {
      return (this.route.firstChild?.paramMap || this.route.paramMap).pipe(
        map(params => params.get(CATEGORY_URL_PARAMETER)),
        filter(tab => tab !== null),
        filter(isTabTypeGuard),
        tap(() => this.socketService.unsubscribeAllCategories()),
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
        map(params => params.get(CATEGORY_URL_PARAMETER)),
        filter(tab => tab !== null),
        filter(isTabTypeGuard),
        tap(tab => this.socketService.subscribeCategories([this.mapUrlParamToCategory(tab)])),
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

  mapUrlParamToCategory(tab: ETabTypes): EMarkets {
    switch (tab) {
      case ETabTypes.STOCKS:
        return EMarkets.STOCKS;
      case ETabTypes.CURRENCIES:
        return EMarkets.CURRENCIES;
      case ETabTypes.COMMODITIES:
        return EMarkets.COMMODITIES;
      case ETabTypes.RUSSIAN_INDEXES:
        return EMarkets.RUSSIAN_INDEXES;
      case ETabTypes.WORLD_INDEXES:
        return EMarkets.WORLD_INDEXES;
      case ETabTypes.CRYPTO:
        return EMarkets.CRYPTO;
      case ETabTypes.ETFs:
        return EMarkets.ETFs;
      case ETabTypes.BONDS:
        return EMarkets.BONDS;
    }
  }

  subscribeCategories(categories: EMarkets[]) {
    this.socketService.subscribeCategories(categories);
  }

  readonly startMarketFeed = this.effect((
    trigger$: Observable<void>
  ) => {
    return trigger$.pipe(
      tap(() => this.socketService.connect()),
      switchMap(() => this.socketService.connectionReady$.pipe(
        switchMap(() => this.currentTab$.pipe(
          filter(isTabTypeGuard),
          map(tab => {
            const category = this.mapUrlParamToCategory(tab);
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
}
