import { inject, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { MOCK_INSTRUMENTS } from '../../types/mock-data';
import { EFinancialInstrumentCategories, Instrument } from '../../../../core/models/financial-instrument';
import { Portfolio, PortfolioAsset } from '../../types/types';
import { PortfolioApiService } from '../portfolio-api/portfolio-api';
import { catchError, combineLatest, EMPTY, Observable, of, startWith, switchMap, tap, withLatestFrom } from 'rxjs';
import { ToastService } from '../../../../core/toast/toast.service';
import { Router } from '@angular/router';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';

type PortfolioState = {
  portfolio: Portfolio | null;
  instruments: Instrument[];
  isLoading: boolean;
  error: string | null;
  createdAt?: number;
};

const defaultState = {
  portfolio: null,
  instruments: MOCK_INSTRUMENTS,
  isLoading: false,
  error: null,
};

@Injectable()
export class PortfolioStoreService extends ComponentStore<PortfolioState> {

  private readonly apiService = inject(PortfolioApiService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);
  private readonly priceWSService = inject(PriceWebSocketService);

  readonly wsData$ = this.priceWSService.allData$;
  readonly isLoading$ = this.priceWSService.isLoading$;
  readonly error$ = this.priceWSService.error$;
  readonly lastUpdatedTimestamp$ = this.priceWSService.lastUpdatedTimestamp$;

  constructor() {
    super(defaultState);
  }

  readonly getPortfolio = this.effect<void>((trigger$) => trigger$.pipe(
    tap(() => this.patchState({
      isLoading: true,
      error: null,
    })),
    switchMap(() => {
      return this.apiService.getPortfolio().pipe(
        tap((response) => {
          this.patchState({
            isLoading: false,
            error: response.error,
          });
          this.updatePortfolio(response.portfolio);
        }),
        catchError((e) => {
          console.error(e.message);
          this.toastService.showError(e.message);
          this.patchState({
            error: e.message,
            isLoading: false,
          });
          return EMPTY;
        }),
      );
    }),
  ));

  readonly updatePortfolio = this.updater((state, portfolio: Portfolio) => {
    return {
      ...state,
      portfolio: portfolio,
    };
  });

  readonly savePortfolio = this.effect<Portfolio>((portfolio$) => {
    return portfolio$.pipe(
      switchMap((portfolio) => {
        return this.apiService.savePortfolio(portfolio).pipe(
          catchError((e) => {
            console.error(e.message);
            this.toastService.showError(e.message);
            this.patchState({ error: e.message });
            return EMPTY;
          })
        );
      }),
      tap(response => {
        this.updatePortfolio(response.portfolio);
        this.toastService.showSuccess('Portfolio saved!');
        this.router.navigate(['/portfolio']);
      }),
    );
  });

  readonly portfolioSelector$: Observable<Portfolio | null> = this.select((state) => state.portfolio);

  readonly hasPortfolio$: Observable<boolean> = this.select(state => !!state.portfolio);

  readonly optionalAssets$: Observable<PortfolioAsset[] | undefined> = this.select(state => state.portfolio?.assets);

  readonly storedAssets$: Observable<PortfolioAsset[]>
    = this.select(state => state.portfolio?.assets ?? []).pipe(
      startWith([] as PortfolioAsset[]),
    );

  readonly connectPriceWebsocket = this.priceWSService.connect;

  private readonly connectAndSubscribeWhenPortfolioReady = this.effect(() => {
    return this.priceWSService.connectionReady$.pipe(
      withLatestFrom(this.optionalAssets$),
      tap(([_, assets]) => {
        if (assets && assets.length > 0) {
          // Создаем Map для передачи в subscribeSymbols
          const symbolsMap = this.convertAssetToMap(assets);

          // Создаем Observable, который эмитит Map один раз
          const symbols$ = of(symbolsMap);

          // Вызываем subscribeSymbols, который принимает Observable
          this.priceWSService.subscribeSymbols(symbols$);
        }
      }),
    );
    // return combineLatest([
    //   this.optionalAssets$,
    //   this.socketService.connectionReady$,
    // ]).pipe(

    //   })
    // );
  });

  private convertAssetToMap(
    assets: PortfolioAsset[]
  ): Map<EFinancialInstrumentCategories, Set<string>> {
    const resultMap: Map<EFinancialInstrumentCategories, Set<string>> = new Map();
    assets.forEach(asset => {
      if (resultMap.has(asset.category)) {
        resultMap.get(asset.category)?.add(asset.symbol);
      } else {
        resultMap.set(asset.category, new Set([asset.symbol]));
      }
    });
    return resultMap;

  }
}
