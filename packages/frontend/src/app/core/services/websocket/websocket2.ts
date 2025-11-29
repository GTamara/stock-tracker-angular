// packages/frontend/src/app/core/services/websocket.service.ts
import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { catchError, EMPTY, Observable, switchMap, tap } from 'rxjs';

export interface WebSocketState {
  isConnected: boolean;
  lastMessage: any;
  error: string | null;
  subscribedStocks: string[];
  stockPrices: { [symbol: string]: number };
}

const initialState: WebSocketState = {
  isConnected: false,
  lastMessage: null,
  error: null,
  subscribedStocks: [],
  stockPrices: {}
};

@Injectable({
  providedIn: 'root'
})
export class WebSocketService extends ComponentStore<WebSocketState> {
  private socket$!: WebSocketSubject<any>;

  constructor() {
    super(initialState);
  }

  // Селекторы
  readonly isConnected$ = this.select(state => state.isConnected);
  readonly error$ = this.select(state => state.error);
  readonly subscribedStocks$ = this.select(state => state.subscribedStocks);
  readonly stockPrices$ = this.select(state => state.stockPrices);

  // VM селектор - мощь NgRx!
  readonly vm$ = this.select(
    this.isConnected$,
    this.subscribedStocks$,
    this.stockPrices$,
    (isConnected, subscribedStocks, stockPrices) => ({
      isConnected,
      subscribedStocks,
      stockPrices,
      hasStocks: subscribedStocks.length > 0
    })
  );

  // Updaters
  private readonly setConnected = this.updater((state, isConnected: boolean) => ({
    ...state,
    isConnected,
    error: isConnected ? null : state.error
  }));

  private readonly setStockPrice = this.updater((state, update: { symbol: string; price: number }) => ({
    ...state,
    stockPrices: {
      ...state.stockPrices,
      [update.symbol]: update.price
    }
  }));

  // Мощные effects как в твоем примере!
  readonly initializeConnection = this.effect((trigger$: Observable<void>) =>
    trigger$.pipe(
      tap(() => {
        this.socket$ = webSocket('ws://localhost:3000');
        this.setupWebSocketListeners();
      }),
      switchMap(() => this.socket$),
      tap({
        next: (message) => this.handleWebSocketMessage(message),
        error: (error) => this.handleWebSocketError(error)
      }),
      catchError(error => {
        this.handleWebSocketError(error);
        return EMPTY;
      })
    )
  );

  readonly subscribeToStocks = this.effect((symbols$: Observable<string[]>) =>
    symbols$.pipe(
      tap(symbols => {
        if (this.socket$ && !this.socket$.closed) {
          this.socket$.next({ type: 'subscribe', symbols });
          this.patchState({ subscribedStocks: symbols });
        }
      })
    )
  );

  private setupWebSocketListeners(): void {
    // Здесь будет мощная логика как в твоем примере
  }

  private handleWebSocketMessage(message: any): void {
    if (message.type === 'connected') {
      this.setConnected(true);
    } else if (message.data && message.data.type === 'price-update') {
      // Обработка обновлений цен
      Object.entries(message.data).forEach(([symbol, price]) => {
        if (symbol !== 'type') {
          this.setStockPrice({ symbol, price: price as number });
        }
      });
    }
  }

  private handleWebSocketError(error: any): void {
    this.patchState({
      error: error.message || 'WebSocket error',
      isConnected: false
    });
  }
}
