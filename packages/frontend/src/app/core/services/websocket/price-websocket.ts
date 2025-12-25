import { inject, Injectable } from '@angular/core';
import { WebSocketConnectionFactory } from './websocket-connection-factory';
import { ComponentStore } from '@ngrx/component-store';
import { WSConnectionState, EProtocols, EMessageType, WebSocketConfig, WSConnectionStatuses } from './types';
import { EFinancialInstrumentCategories, FinancialInstrument, isFinancialInstrumentCategoryGuard, isFinancialInstrumentKeyGuard } from '../../models/financial-instrument';
import { catchError, defer, delay, EMPTY, exhaustMap, filter, finalize, Observable, of, retry, retryWhen, shareReplay, Subject, switchMap, tap } from 'rxjs';
import { ToastService } from '../../toast/toast.service';
import { mergeCollectionsToSet } from '../../utils/helper-functions/merge-collections';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { createTransportConnectionStatus, isConnected } from './websocket-helpers';
import { WebSocketSubject } from 'rxjs/webSocket';
import { WebSocketStateService } from './websocket-state.service';
import { convertMapToObject } from '../../../lib/utils/helper-functions/convert-map-to-object';
import { All } from '../../models/types';
import { convertMapToArray } from '../../../lib/utils/helper-functions/convert-map-to-array';
import { convertObjectToMap } from '../../../lib/utils/helper-functions/convert-object-to-map';
export interface PriceMessage {
  type: EMessageType;
  payload?: {
    // Для PRICE_UPDATE
    data?: Record<EFinancialInstrumentCategories, FinancialInstrument[]>;
    // Для SUBSCRIBE_CATEGORIES
    subscribedCategories?: EFinancialInstrumentCategories[];
    // Для SUBSCRIBE_SYMBOLS
    symbols?: Record<EFinancialInstrumentCategories, string[]>;
  };
  success?: boolean;
  error?: string;
  message?: string;
  timestamp?: number;
}

// type Test = NonNullable<PriceMessage['payload']> extends { data: infer T } ? T : never;

interface State {
  isLoading: boolean;
  error: string | null;
  // данные, которые прислал бэк
  data: Record<EFinancialInstrumentCategories, Map<string, FinancialInstrument> | undefined>;
  // подписки фронта
  subscriptions?: Map<EFinancialInstrumentCategories, Set<string> | All> | undefined;
  lastUpdatedTimestamp?: number | undefined;
}

const defaultState: State = {
  isLoading: false,
  error: null,
  data: {
    [EFinancialInstrumentCategories.STOCKS]: undefined,
    [EFinancialInstrumentCategories.CURRENCIES]: undefined,
    [EFinancialInstrumentCategories.COMMODITIES]: undefined,
    [EFinancialInstrumentCategories.RUSSIAN_INDICES]: undefined,
    [EFinancialInstrumentCategories.WORLD_INDICES]: undefined,
    [EFinancialInstrumentCategories.CRYPTO]: undefined,
    [EFinancialInstrumentCategories.BONDS]: undefined,
    [EFinancialInstrumentCategories.ETFs]: undefined,
  },
  subscriptions: undefined,
  lastUpdatedTimestamp: undefined,
};

@Injectable()
export class PriceWebSocketService extends ComponentStore<State> {

  private factory = inject(WebSocketConnectionFactory);
  private wsStateService = inject(WebSocketStateService);
  private toastService = inject(ToastService);

  private priceSocketSubject: WebSocketSubject<PriceMessage> | null = null;
  private connectionReadySubject = new Subject<void>();
  readonly connectionReady$ = this.connectionReadySubject.asObservable();

  // readonly priceMessages$ = this.priceSocketSubject?.asObservable() ;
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

  // readonly isConnectionReady$ = createIsConnectionReady(
  //   this.priceMessages$.pipe(
  //     filter((msg): msg is PriceMessage => msg !== null),
  //   ),
  //   this.closeConnectionSubj,
  // );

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

  readonly isLoading$ = this.select(state => state.isLoading);
  readonly error$ = this.select(state => state.error);
  readonly lastUpdatedTimestamp$ = this.select(state => state.lastUpdatedTimestamp);
  readonly stocks$ = this.select(state => convertMapToArray(state.data.stocks));
  readonly currencies$ = this.select(state => convertMapToArray(state.data.currencies));
  readonly commodities$ = this.select(state => convertMapToArray(state.data.commodities));
  readonly russianIndices$ = this.select(state => convertMapToArray(state.data.russianIndices));
  readonly worldIndices$ = this.select(state => convertMapToArray(state.data.worldIndices));
  readonly crypto$ = this.select(state => convertMapToArray(state.data.crypto));
  readonly bonds$ = this.select(state => convertMapToArray(state.data.bonds));
  readonly etfs$ = this.select(state => convertMapToArray(state.data.etfs));
  readonly allData$ = this.select(state => {
    return {
      [EFinancialInstrumentCategories.STOCKS]: convertMapToArray(state.data.stocks),
      [EFinancialInstrumentCategories.CURRENCIES]: convertMapToArray(state.data.currencies),
      [EFinancialInstrumentCategories.COMMODITIES]: convertMapToArray(state.data.commodities),
      [EFinancialInstrumentCategories.RUSSIAN_INDICES]: convertMapToArray(state.data.russianIndices),
      [EFinancialInstrumentCategories.WORLD_INDICES]: convertMapToArray(state.data.worldIndices),
      [EFinancialInstrumentCategories.CRYPTO]: convertMapToArray(state.data.crypto),
      [EFinancialInstrumentCategories.BONDS]: convertMapToArray(state.data.bonds),
      [EFinancialInstrumentCategories.ETFs]: convertMapToArray(state.data.etfs),
    };
  });

  readonly connect = this.effect((trigger$: Observable<void>) => {
    if (this.firstMessage) {
      this.patchState({ isLoading: true });
    }
    return trigger$.pipe(
      takeUntilDestroyed(),
      // Создаем соединение
      // Не создавать новое соединение пока старое работает, на всякий случай, хотя, вроде бы таких ситуаций быть не должно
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
    symbols$: Observable<Map<EFinancialInstrumentCategories, Set<string> | All>>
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
    symbols$: Observable<Map<EFinancialInstrumentCategories, Set<string> | All>>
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
    categiries$: Observable<EFinancialInstrumentCategories[]>
  ) => {
    return categiries$.pipe(
      filter(() => isConnected(this.priceSocketSubject)),
      tap((categories: EFinancialInstrumentCategories[]) => {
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
        console.log('✅ CONNECTED msg type');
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
        console.log('SUBSCRIBED_SYMBOLS:', message.payload);
        break;


      case EMessageType.PRICE_UPDATE:
        if (this.firstMessage) {
          this.patchState({
            isLoading: false,
          });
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
        // console.log('🔌 PRICE_UPDATE msg type');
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
      case EMessageType.INITIAL_DATA:
        // console.log('📊 INITIAL_DATA msg type');
        break;
      case EMessageType.PONG:
        console.log('📊 PONG msg type');
    }
  }

  handleError(error: any): Observable<never> {
    console.error(error);
    this.toastService.showError('WebSocket connection error');
    return EMPTY;
  }

  // mergeAllSubscribedSymbols(
  //   symbols1: State['subscribedSymbols'],
  //   symbols2: PriceMessage['subscribedSymbols']
  // ): State['subscribedSymbols'] {
  //   return {
  //     stocks: mergeCollectionsToSet(symbols1.stocks, symbols2?.stocks ?? []),
  //     currencies: mergeCollectionsToSet(symbols1.currencies, symbols2?.currencies ?? []),
  //     commodities: mergeCollectionsToSet(symbols1.commodities, symbols2?.commodities ?? []),
  //     russianIndices: mergeCollectionsToSet(symbols1.russianIndices, symbols2?.russianIndices ?? []),
  //     worldIndices: mergeCollectionsToSet(symbols1.worldIndices, symbols2?.worldIndices ?? []),
  //     crypto: mergeCollectionsToSet(symbols1.crypto, symbols2?.crypto ?? []),
  //     bonds: mergeCollectionsToSet(symbols1.bonds, symbols2?.bonds ?? []),
  //     etfs: mergeCollectionsToSet(symbols1.etfs, symbols2?.etfs ?? []),
  //   };
  // }

  convertResponseToPriceData(data: Record<EFinancialInstrumentCategories, FinancialInstrument[]>): Record<EFinancialInstrumentCategories, Map<string, FinancialInstrument>> {
    const categoriesToUpdate = Object.keys(data) as EFinancialInstrumentCategories[];

    return categoriesToUpdate.reduce((acc, category) => {
      if (!isFinancialInstrumentCategoryGuard(category)) {
        console.error(`Unknown category`, category);
        return acc;
      }
      acc[category] = new Map(data[category].map(instrument => [instrument.symbol, instrument]));
      return acc;
    }, {} as Record<EFinancialInstrumentCategories, Map<string, FinancialInstrument>>);
  }

  mergePriceData(
    storedData: State['data'],
    newData: Record<EFinancialInstrumentCategories, FinancialInstrument[]>
  ): State['data'] {

    if (!newData) {
      return storedData;
    }
    const resultData = { ...storedData };
    const categoriesToUpdate = Object.keys(newData) as EFinancialInstrumentCategories[];

    categoriesToUpdate.forEach(category => {

      if (!isFinancialInstrumentCategoryGuard(category)) {
        console.error(`Unknown category`, category);
        return;
      }

      const newInstruments = newData[category];
      const storedInstruments = new Map(resultData[category]);

      for (const newInstrument of newInstruments ?? []) {
        // const instrumentToUpdate = storedInstruments.get(newInstrument.symbol);
        storedInstruments.set(newInstrument.symbol, newInstrument);
      }
      resultData[category] = storedInstruments;
    });

    return resultData;
  }

}
