import { inject, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { FormPortfolio, Portfolio, StaticAsset } from '../../types/types';
import { PortfolioApiService, AssetsBackendModel } from '../portfolio-api/portfolio-api';
import { catchError, EMPTY, Observable, of, startWith, switchMap, tap, withLatestFrom } from 'rxjs';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { EMarkets, Instrument } from '@core/models/financial-instrument';
import { SourceInstrumentsDataByCategory } from '@core/services/websocket/types';
import { ToastService } from '@core/services/toast/toast.service';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';

type PortfolioState = {
  portfolio: Portfolio | null;
  instruments: Instrument[];
  isLoading: boolean;
  isConnectionReady: boolean;
  error: string | null;
  createdAt?: number;
};

const defaultState = {
  portfolio: null,
  instruments: [],
  isLoading: false,
  isConnectionReady: false,
  error: null,
};

@Injectable()
export class PortfolioStoreService extends ComponentStore<PortfolioState> {

  private readonly apiService = inject(PortfolioApiService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);
  private readonly priceWSService = inject(PriceWebSocketService);

  private readonly wsSourceData$: Observable<SourceInstrumentsDataByCategory> = this.priceWSService.allData$;
  readonly isWSLoading$: Observable<boolean> = this.priceWSService.isWSLoading$;
  private readonly error$: Observable<string | null> = this.priceWSService.error$;
  private readonly lastUpdatedTimestamp$: Observable<number | undefined> = this.priceWSService.lastUpdatedTimestamp$;
  readonly symbolsSubscribed$: Observable<void> = this.priceWSService.symbolsSubscribed$;
  private readonly isConnectionReady$: Observable<boolean> = this.select(state => state.isConnectionReady);

  private readonly portfolioSelector$: Observable<Portfolio | null> = this.select((state) => state.portfolio);
  private readonly hasPortfolio$: Observable<boolean> = this.select(state => !!state.portfolio);
  private readonly optionalAssets$: Observable<StaticAsset[] | undefined> = this.select(state => state.portfolio?.assets);
  private readonly storedAssets$: Observable<StaticAsset[]>
    = this.select(state => state.portfolio?.assets ?? []).pipe(
      startWith([] as StaticAsset[]),
    );

  readonly wsSourceData = toSignal<SourceInstrumentsDataByCategory>(this.wsSourceData$);
  readonly isConnectionReady = toSignal<boolean>(this.isConnectionReady$);
  readonly portfolioSource = toSignal<Portfolio | null>(this.portfolioSelector$, { initialValue: null });
  readonly storedAssets = toSignal(this.storedAssets$, { initialValue: [] });
  readonly hasPortfolio = toSignal(this.hasPortfolio$, { initialValue: false });
  readonly isWsLoading = toSignal(
    this.select(state => state.isLoading),
    // { initialValue: false }
  );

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
          const respPortfolio = response.portfolio;
          this.updatePortfolio({
            name: respPortfolio.name,
            description: respPortfolio.description,
            createdAt: respPortfolio.createdAt,
            riskLevel: respPortfolio.riskLevel,
            assets: respPortfolio.assets,
          });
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

  readonly savePortfolio = this.effect<FormPortfolio>((portfolio$) => {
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
        this.updatePortfolio(
          {
            name: response.portfolio.name,
            description: response.portfolio.description,
            createdAt: response.portfolio.createdAt,
            riskLevel: response.portfolio.riskLevel,
            assets: response.portfolio.assets,
          },
        );
        this.toastService.showSuccess('Portfolio saved!');
        this.router.navigate(['/portfolio']);
      }),
    );
  });

  readonly connectPriceWebsocket = this.priceWSService.connect;

  private readonly connectAndSubscribeWhenPortfolioReady = this.effect(() => {
    return this.priceWSService.connectionReady$.pipe(
      tap(() => {
        this.patchState({
          isConnectionReady: true,
        });
      }),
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
  });

  // for backend response only!
  private convertAssetToMap(
    assets: StaticAsset[]
  ): Map<EMarkets, Set<string>> {
    const resultMap: Map<EMarkets, Set<string>> = new Map();
    assets.forEach(asset => {
      const category = asset.instrument.category;
      const symbol = asset.instrument?.symbol;

      if (!category || !symbol) {
        throw new Error('Unknown category or symbol');
      }
      if (resultMap.has(category)) {
        resultMap.get(category)?.add(symbol);
      } else {
        resultMap.set(category, new Set([symbol]));
      }
    });
    return resultMap;
  }
}
