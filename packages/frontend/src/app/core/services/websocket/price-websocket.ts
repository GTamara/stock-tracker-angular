import { inject, Injectable } from '@angular/core';
import { WebSocketConnectionFactory } from './websocket-connection-factory';
import { ComponentStore } from '@ngrx/component-store';
import { WSConnectionState, EProtocols, EMessageType, WebSocketConfig, WSConnectionStatuses, SourceInstrumentsDataByCategory } from './types';
import { catchError, combineLatest, defer, EMPTY, exhaustMap, filter, finalize, Observable, retry, Subject, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { isConnected } from './websocket-helpers';
import { WebSocketSubject } from 'rxjs/webSocket';
import { WebSocketStateService } from './websocket-state.service';
import { EMarkets, Instrument, isFinancialInstrumentCategoryGuard } from '@core/models/financial-instrument';
import { convertMapToArray } from '@lib/utils/helper-functions/convert-map-to-array';
import { convertMapToObject } from '@lib/utils/helper-functions/convert-object-to-map';
import { All } from '@core/models/types';
import { ToastService } from '@core/services/toast/toast.service';
export interface PriceMessage {
  type: EMessageType;
  payload?: {
    // Для PRICE_UPDATE
    data?: Record<EMarkets, Instrument[]>;
    // Для SUBSCRIBE_CATEGORIES
    subscribedCategories?: EMarkets[];
    // Для SUBSCRIBE_SYMBOLS
    symbols?: Record<EMarkets, string[]>;
  };
  success?: boolean;
  error?: string;
  message?: string;
  timestamp?: number;
}

interface State {
  isWSLoading: boolean;
  error: string | null;
  // данные, которые прислал бэк
  data: Record<EMarkets, Map<string, Instrument> | undefined>;
  // подписки фронта
  subscriptions?: Map<EMarkets, Set<string> | All> | undefined;
  lastUpdatedTimestamp?: number | undefined;
}

const defaultState: State = {
  isWSLoading: false,
  error: null,
  data: {
    [EMarkets.STOCKS]: undefined,
    [EMarkets.CURRENCIES]: undefined,
    [EMarkets.COMMODITIES]: undefined,
    [EMarkets.RUSSIAN_INDEXES]: undefined,
    [EMarkets.WORLD_INDICES]: undefined,
    [EMarkets.CRYPTO]: undefined,
    [EMarkets.BONDS]: undefined,
    [EMarkets.ETFs]: undefined,
  },
  subscriptions: undefined,
  lastUpdatedTimestamp: undefined,
};

@Injectable()
export class PriceWebSocketService extends ComponentStore<State> {

  private readonly factory = inject(WebSocketConnectionFactory);
  private readonly wsStateService = inject(WebSocketStateService);
  private readonly toastService = inject(ToastService);

  private priceSocketSubject: WebSocketSubject<PriceMessage> | null = null;
  private readonly connectionReadySubject = new Subject<void>();
  private readonly symbolsSubscribedSubject = new Subject<void>();

  readonly connectionReady$ = this.connectionReadySubject.asObservable();
  readonly symbolsSubscribed$ = this.symbolsSubscribedSubject.asObservable();

  // readonly priceMessages$ = this.priceSocketSubject?.asObservable();
  // priceMessages$ Вычисляется ПРИ СОЗДАНИИ СЕРВИСА!
  // В этот момент priceSocketSubject = undefined
  // ⇒ priceMessages$ = EMPTY (навсегда!)

  readonly priceMessages$ = defer(() =>
    this.priceSocketSubject?.asObservable() ?? EMPTY
  );
  // defer создаёт Observable ЛЕНИВО
  // Вычисляется ПРИ КАЖДОЙ ПОДПИСКЕ!
  // ⇒ Когда подписываемся — subject уже создан!

  private readonly openConnectionSubj = new Subject<Event>();
  readonly openConnection$ = this.openConnectionSubj.asObservable();
  private readonly closeConnectionSubj = new Subject<CloseEvent>();

  private config: WebSocketConfig = {
    url: 'ws://localhost:3001/ws/prices',
    protocol: EProtocols.PRICES_WS,
    reconnectInterval: 5000,
    maxRetries: 5,
    openObserver: this.openConnectionSubj,
    closeObserver: this.closeConnectionSubj,
  };

  readonly transportConnectionState$: Observable<WSConnectionState>
    = this.wsStateService.createTransportConnectionStatus(
      this.openConnectionSubj,
      this.closeConnectionSubj,
      this.config.url
    );

  firstMessage = true;

  constructor() {
    super(defaultState);

    // подписка на поток изменений состояния соединения.
    this.syncWsStateEffect(this.transportConnectionState$);
  }

  private readonly syncWsStateEffect = this.effect((state$: Observable<WSConnectionState>) => {
    return state$.pipe(
      tap(state => this.wsStateService.updateState(state)),
    )
  });

  readonly isWSLoading$: Observable<boolean> = this.select(state => state.isWSLoading).pipe(
    tap(x => console.log('!!!!!!!!!!!!! isWSLoading', x)),
  );
  readonly error$ = this.select(state => state.error);
  readonly lastUpdatedTimestamp$ = this.select(state => state.lastUpdatedTimestamp);

  readonly stocks$ = this.select(state => convertMapToArray(state.data.stocks));
  readonly currencies$ = this.select(state => convertMapToArray(state.data.currencies));
  readonly commodities$ = this.select(state => convertMapToArray(state.data.commodities));
  readonly russianIndexes$ = this.select(state => convertMapToArray(state.data.russianIndexes));
  readonly worldIndices$ = this.select(state => convertMapToArray(state.data.worldIndices));
  readonly crypto$ = this.select(state => convertMapToArray(state.data.crypto));
  readonly bonds$ = this.select(state => convertMapToArray(state.data.bonds));
  readonly etfs$ = this.select(state => convertMapToArray(state.data.etfs));
  readonly optionalAllData$: Observable<SourceInstrumentsDataByCategory> = this.select(state => {
    return {
      [EMarkets.STOCKS]: convertMapToArray(state.data.stocks),
      [EMarkets.CURRENCIES]: convertMapToArray(state.data.currencies),
      [EMarkets.COMMODITIES]: convertMapToArray(state.data.commodities),
      [EMarkets.RUSSIAN_INDEXES]: convertMapToArray(state.data.russianIndexes),
      [EMarkets.WORLD_INDICES]: convertMapToArray(state.data.worldIndices),
      [EMarkets.CRYPTO]: convertMapToArray(state.data.crypto),
      [EMarkets.BONDS]: convertMapToArray(state.data.bonds),
      [EMarkets.ETFs]: convertMapToArray(state.data.etfs),
    };
  });

  // readonly allData$ = this.symbolsSubscribedSubject.asObservable().pipe(
  //   switchMap(() => this.optionalAllData$),
  // );

  readonly allData$ = this.optionalAllData$

  readonly connect = this.effect((trigger$: Observable<void>) => {
    if (this.firstMessage) {
      this.patchState({ isWSLoading: true });
      console.log('isWSLoading: true')
    }
    return trigger$.pipe(
      takeUntilDestroyed(),
      // Создаем соединение
      // Не создавать новое соединение пока старое работает, на всякий случай, хотя штатно таких ситуаций быть не должно
      exhaustMap(() => {
        const connection: WebSocketSubject<PriceMessage>
          = this.factory.createConnection<PriceMessage>(this.config);
        this.priceSocketSubject = connection;

        // Слушаем сообщения
        return this.priceSocketSubject.pipe(
          retry({
            count: this.config.maxRetries,
            delay: this.config.reconnectInterval,
          }),
          tap((message: PriceMessage) => {
            this.handleMessage(message);
          }),
          catchError(error => {
            this.handleError(error);
            return EMPTY;
          }),
          finalize(() => {
            this.disconnect();
            console.log('WebSocket connection finished');
          })
        );
      })
    );
  });

  readonly subscribeSymbols = this.effect((
    symbols$: Observable<Map<EMarkets, Set<string> | All>>
  ) => {
    return symbols$.pipe(
      filter(() => isConnected(this.priceSocketSubject)),
      retry(1),
      tap(symbols => {
        console.log('🚀 Sending subscription:', symbols);
        this.priceSocketSubject?.next({
          type: EMessageType.SUBSCRIBE_SYMBOLS,
          payload: {
            symbols: convertMapToObject(symbols)
          }
        });
      }),
      catchError(error => {
        console.error('Subscription error:', error);
        return EMPTY;
      })
    );
  })

  readonly unsubscribeSymbols = this.effect((
    symbols$: Observable<Map<EMarkets, Set<string> | All>>
  ) => {
    return symbols$.pipe(
      filter(() => isConnected(this.priceSocketSubject)),
      tap(symbols => {console.log('symbols', symbols);
        console.log('🚀 Sending subscription:', symbols);
        this.priceSocketSubject?.next({
          type: EMessageType.UNSUBSCRIBE_SYMBOLS,
          payload: {
            symbols: convertMapToObject(symbols)
          }
        });
      }),
      catchError(error => {
        console.error('Subscription error:', error);
        return EMPTY;
      })
    );
  })

  readonly subscribeCategories = this.effect((
    categiries$: Observable<EMarkets[]>
  ) => {
    return categiries$.pipe(
      filter(() => isConnected(this.priceSocketSubject)),
      tap((categories: EMarkets[]) => {
        console.log('🚀 Sending subscription:', categories);
        this.priceSocketSubject?.next({
          type: EMessageType.SUBSCRIBE_CATEGORIES,
          payload: {
            subscribedCategories: categories
          }
        });
      }),
      catchError(error => {
        console.error('Subscription error:', error);
        return EMPTY;
      })
    );
  });

  unsubscribeAllCategories = this.effect((trigger$: Observable<void>) => {
    return trigger$.pipe(
      filter(() => isConnected(this.priceSocketSubject)),
      tap(() => {
        this.priceSocketSubject?.next({
          type: EMessageType.UNSUBSCRIBE_ALL
        });
      })
    )
  });

  subscribeAllCategories = this.effect((trigger$: Observable<void>) => {
    return trigger$.pipe(
      filter(() => isConnected(this.priceSocketSubject)),
      tap(() => {
        this.priceSocketSubject?.next({
          type: EMessageType.SUBSCRIBE_ALL
        });
      }),
      catchError(error => {
        console.error('Subscription error:', error);
        return EMPTY;
      }),
    );
  })

  disconnect(): void {
    if (this.priceSocketSubject) {
      this.priceSocketSubject.complete();

      this.priceSocketSubject = null;

      this.wsStateService.updateState({
        status: WSConnectionStatuses.DISCONNECTED,
        message: 'Disconnected',
        timestamp: new Date()
      });
    }
  }

  handleMessage(message: PriceMessage): void {
    switch (message.type) {
      case EMessageType.CONNECTED:
        this.wsStateService.updateState({
          status: WSConnectionStatuses.CONNECTED,
          message: 'Connected',
          timestamp: new Date(),
        });
        this.connectionReadySubject.next();
        break;

      case EMessageType.SUBSCRIBED_SYMBOLS:
        // this.patchState(state => {
        //   return {
        //     ...state,
        //     subscribedSymbols: this.mergeAllSubscribedSymbols(
        //       state.subscribedSymbols,
        //       message.subscribedSymbols
        //     ),
        //   }
        // });
        this.symbolsSubscribedSubject.next();
        // console.log('SUBSCRIBED_SYMBOLS:', message.payload);
        break;


      case EMessageType.PRICE_UPDATE:
        if (this.firstMessage) {
          this.patchState({
            isWSLoading: false,
          });
          console.log('isWSLoading: false, firstMessage: false');
          this.firstMessage = false;
        }

        const data = message.payload?.data;

        if (!data) {
          return;
        }
        this.patchState(state => {
          return {
            ...state,
            data: this.convertResponseToPriceData(data),
            lastUpdatedTimestamp: message.timestamp,
          }
        });
        break;
      case EMessageType.ERROR:
        this.toastService.showError(message.error ?? 'WebSocket connection error');
        console.error('💥 ERROR msg type', message.error);
        break;
      case EMessageType.DISCONNECTED:
        console.log('❌ DISCONNECTED msg type');
        break;
      case EMessageType.CLOSE:
        console.log('❌ CLOSE msg type. WebSocket closed');
        break;
      case EMessageType.PONG:
        console.log('PONG msg type');
    }
  }

  handleError(error: any): Observable<never> {
    console.error(error);
    this.toastService.showError('WebSocket connection error');
    return EMPTY;
  }

  convertResponseToPriceData(data: Record<EMarkets, Instrument[]>): Record<EMarkets, Map<string, Instrument>> {
    const categoriesToUpdate = Object.keys(data) as EMarkets[];

    return categoriesToUpdate.reduce((acc, category) => {
      if (!isFinancialInstrumentCategoryGuard(category)) {
        console.error(`Unknown category`, category);
        return acc;
      }
      acc[category] = new Map(data[category].map(instrument => [instrument.symbol, instrument]));
      return acc;
    }, {} as Record<EMarkets, Map<string, Instrument>>);
  }

  mergePriceData(
    storedData: State['data'],
    newData: Record<EMarkets, Instrument[]>
  ): State['data'] {

    if (!newData) {
      return storedData;
    }
    const resultData = { ...storedData };
    const categoriesToUpdate = Object.keys(newData) as EMarkets[];

    categoriesToUpdate.forEach(category => {

      if (!isFinancialInstrumentCategoryGuard(category)) {
        console.error(`Unknown category`, category);
        return;
      }

      const newInstruments = newData[category];
      const storedInstruments = new Map(resultData[category]);

      for (const newInstrument of newInstruments ?? []) {
        storedInstruments.set(newInstrument.symbol, newInstrument);
      }
      resultData[category] = storedInstruments;
    });

    return resultData;
  }

}
