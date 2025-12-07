import { inject, Injectable } from '@angular/core';
import { WebSocketConnectionFactory } from './websocket-connection-factory';
import { ComponentStore } from '@ngrx/component-store';
import { ConnectionStatus, EProtocols, MessageType, WebSocketConfig } from './types';
import { FinancialInstrument } from '../../models/financial-instrument';
import { catchError, EMPTY, exhaustMap, finalize, Observable, Subject, tap } from 'rxjs';
import { ToastService } from '../../toast/toast.service';
import { mergeCollectionsToSet } from '../../utils/helper-functions/merge-collections';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { createConnectionStatus } from './websocket-helpers';
import { WebSocketSubject } from 'rxjs/webSocket';

export interface PriceMessage {
  type: MessageType;
  data?: {
    stocks?: FinancialInstrument[];
    currencies?: FinancialInstrument[];
    commodities?: FinancialInstrument[];
    russianIndices?: FinancialInstrument[];
    worldIndices?: FinancialInstrument[];
    crypto?: FinancialInstrument[];
    bonds?: FinancialInstrument[];
    etfs?: FinancialInstrument[];
  };
  subscribedSymbols?: {
    stocks?: string[];
    currencies?: string[];
    commodities?: string[];
    russianIndices?: string[];
    worldIndices?: string[];
    crypto?: string[];
    bonds?: string[];
    etfs?: string[];
  };
  error?: string;

}

interface State {
  isLoading: boolean;
  error: string | null;
  subscribedSymbols: {
    stocks: Set<string>;
    currencies: Set<string>;
    commodities: Set<string>;
    russianIndices: Set<string>;
    worldIndices: Set<string>;
    crypto: Set<string>;
    bonds: Set<string>;
    etfs: Set<string>;
  };
  data: {
    stocks: FinancialInstrument[];
    currencies: FinancialInstrument[];
    commodities: FinancialInstrument[];
    russianIndices: FinancialInstrument[];
    worldIndices: FinancialInstrument[];
    crypto: FinancialInstrument[];
    bonds: FinancialInstrument[];
    etfs: FinancialInstrument[];
  };
}

const defaultState: State = {
  isLoading: false,
  error: null,
  subscribedSymbols: {
    stocks: new Set(),
    currencies: new Set(),
    commodities: new Set(),
    russianIndices: new Set(),
    worldIndices: new Set(),
    crypto: new Set(),
    bonds: new Set(),
    etfs: new Set(),
  },
  data: {
    stocks: [],
    currencies: [],
    commodities: [],
    russianIndices: [],
    worldIndices: [],
    crypto: [],
    bonds: [],
    etfs: [],
  }
};

@Injectable()
export class PriceWebSocketService extends ComponentStore<State> {

  private factory = inject(WebSocketConnectionFactory);
  private toastService = inject(ToastService);

  private connection: WebSocketSubject<PriceMessage> | null = null;
  readonly openConnectionSubj$ = new Subject<Event>();
  readonly closeConnectionSubj$ = new Subject<CloseEvent>();

  private config: WebSocketConfig = {
    url: 'ws://localhost:3001/prices',
    protocol: EProtocols.PRICES_WS,
    reconnectInterval: 5000,
    maxRetries: 5,
    openObserver: this.openConnectionSubj$,
    closeObserver: this.closeConnectionSubj$,
  };

  readonly connectionStatus$: Observable<ConnectionStatus> = createConnectionStatus(
    this.openConnectionSubj$,
    this.closeConnectionSubj$,
    this.config.url
  );

  firstMessage = true;

  constructor() {
    super(defaultState);
  }

  readonly isLoading$ = this.select(state => state.isLoading);
  readonly error$ = this.select(state => state.error);
  readonly stocks$ = this.select(state => state.data.stocks);
  readonly currencies$ = this.select(state => state.data.currencies);
  readonly commodities$ = this.select(state => state.data.commodities);
  readonly russianIndices$ = this.select(state => state.data.russianIndices);
  readonly worldIndices$ = this.select(state => state.data.worldIndices);
  readonly crypto$ = this.select(state => state.data.crypto);
  readonly bonds$ = this.select(state => state.data.bonds);
  readonly etfs$ = this.select(state => state.data.etfs);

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
        this.connection = connection;

        // Слушаем сообщения
        return this.connection.pipe(
          tap((message: PriceMessage) => {
            this.handleMessage(message);
          }),
          catchError(error => {
            this.handleError(error);
            return EMPTY;
          }),
          finalize(() => {
            console.log('WebSocket connection finished');
          })
        );
      })
    );
  });

  disconnect(): void {
    if (this.connection) {
      this.connection.complete();

      this.connection = null;
    }
  }

  handleMessage(message: PriceMessage): void {
    switch (message.type) {
      case MessageType.CONNECTED:
        console.log('✅ WebSocket connected successfully');
        break;
      case MessageType.SUBSCRIBED_SYMBOLS:
        this.patchState(state => {
          return {
            ...state,
            subscribedSymbols: this.mergeAllSubscribedSymbols(
              state.subscribedSymbols,
              message.subscribedSymbols
            ),
          }
        });
        console.log('📈 subscribed to:', message.subscribedSymbols);
        break;
      case MessageType.PRICE_UPDATE:
        // console.log('PRICE_UPDATE', message);
        // Обработка обновлений цен
        if (this.firstMessage) {
          this.patchState({ isLoading: false });
          this.firstMessage = false;
          console.log('🔌!!!!!!!!!!!! connecting finished');
        }
        this.patchState(state => {
          return {
            ...state,
            data: this.mergePriceData(state.data, message.data)
          }
        });
        console.log('📊 !!!Price update received');
        break;
      case MessageType.ERROR:
        this.toastService.showError(message.error ?? 'WebSocket connection error');
        console.error('💥 WebSocket error:', message.error);
        break;
      case MessageType.DISCONNECTED:
        console.log('❌ WebSocket disconnected');
        break;
      case MessageType.CLOSE:
        console.log('❌ WebSocket closed');
        break;
      case MessageType.INITIAL_DATA:
        console.log('📊 Initial data received');
        break;
      case MessageType.PONG:
        console.log('📊 Pong received');
    }
  }

  handleError(error: any): Observable<never> {
    console.error(error);
    this.toastService.showError('WebSocket connection error');
    return EMPTY;
  }

  mergeAllSubscribedSymbols(
    symbols1: State['subscribedSymbols'],
    symbols2: PriceMessage['subscribedSymbols']
  ): State['subscribedSymbols'] {
    return {
      stocks: mergeCollectionsToSet(symbols1.stocks, symbols2?.stocks ?? []),
      currencies: mergeCollectionsToSet(symbols1.currencies, symbols2?.currencies ?? []),
      commodities: mergeCollectionsToSet(symbols1.commodities, symbols2?.commodities ?? []),
      russianIndices: mergeCollectionsToSet(symbols1.russianIndices, symbols2?.russianIndices ?? []),
      worldIndices: mergeCollectionsToSet(symbols1.worldIndices, symbols2?.worldIndices ?? []),
      crypto: mergeCollectionsToSet(symbols1.crypto, symbols2?.crypto ?? []),
      bonds: mergeCollectionsToSet(symbols1.bonds, symbols2?.bonds ?? []),
      etfs: mergeCollectionsToSet(symbols1.etfs, symbols2?.etfs ?? []),
    };
  }

  mergePriceData(storedData: State['data'], newData: PriceMessage['data']): State['data'] {
    if (!newData) {
      return storedData;
    }
    const resultData = { ...storedData };
    const keysToUpdate = Object.keys(newData);

    keysToUpdate.forEach(key => {
      const newInstruments = newData[key as keyof State['data']];
      const storedInstruments = [...resultData[key as keyof State['data']]];

      for (const newInstrument of newInstruments ?? []) {
        const index = storedInstruments.findIndex(i => i.symbol === newInstrument.symbol);

        if (index > -1) {
          storedInstruments[index] = newInstrument;
        }
        else {
          storedInstruments.push(newInstrument);
        }
      }
      resultData[key as keyof State['data']] = storedInstruments;
    });

    return resultData;
  }
}
