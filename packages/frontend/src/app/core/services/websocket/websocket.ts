import { Injectable, signal } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { catchError, map, merge, mergeMap, Observable, of, share, shareReplay, startWith, Subject, tap, throttleTime } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { ConnectionStatus } from './types';

interface StockState {
  subscribedStocks: string[];
}

const defaultState: StockState = {
  subscribedStocks: []
};

export interface StockMessage {
  type: string;
  data?: any;
  symbols?: string[];
}

@Injectable({ providedIn: 'root' })
export class WebsocketService extends ComponentStore<StockState> {

  private readonly startConnectionSubj = new Subject<void>();
  readonly websocketError$ = new Subject<CloseEvent>();
  readonly openConnectionSubj$ = new Subject<Event>();

  // Сигналы для UI состояния
  // readonly connectionStatus = signal<'connected' | 'disconnected' | 'error'>('disconnected');
  readonly lastMessage = signal<any>(null);
  readonly pendingSubscriptions = signal<string[]>([]); // Ожидающие подтверждения подписки

  private stockSubject!: WebSocketSubject<StockMessage>;

  constructor() {
    super(defaultState);
    this.initSocketSubject();
    this.reinitConnection();
    this.setupMessageHandlers();
  }

  // Главный поток финансовых данных
  readonly financialStream$ = this.startConnectionSubj.pipe(
    tap(() => {
      console.log('🔄 Starting WebSocket connection...');
      this.initSocketSubject();
    }),
    mergeMap(() => {
      return this.stockSubject.pipe(
        catchError((error) => {
          console.error('💥 WebSocket error:', error);
          // this.connectionStatus.set('error');
          this.reinitConnection();
          return of(error);
        })
      );
    }),
    tap(message => {
      this.lastMessage.set(message);
    }),
    share()
  );

  // Селекторы
  readonly subscribedStocks$ = this.select(state => state.subscribedStocks);

  private initSocketSubject(): void {
    const url = 'ws://localhost:3000';

    // Закрываем предыдущее соединение если есть
    if (this.stockSubject) {
      this.stockSubject.complete();
    }

    this.stockSubject = webSocket<StockMessage>({
      url: url,
      deserializer: (e: MessageEvent) => JSON.parse(e.data),
      closeObserver: this.websocketError$,
      openObserver: this.openConnectionSubj$,
    });
  }

  disconnect(): void {
    this.stockSubject.complete();
    this.patchState({ subscribedStocks: [] });
  }

  private handleMessage(message: StockMessage): void {
    switch (message.type) {
      case 'connected':
        // this.connectionStatus.set('connected');
        console.log('✅ WebSocket connected successfully');
        // Восстанавливаем подписки при переподключении
        const currentSubs = this.get().subscribedStocks;
        if (currentSubs.length > 0) {
          this.subscribeToStocks(currentSubs);
        }
        break;

      case 'subscribed':
        console.log('📈 Successfully subscribed to:', message.symbols);
        break;

      case 'price-update':
        // Обработка обновлений цен
        console.log('📊 Price update received');
        break;

      case 'news':
        // Обработка новостей
        console.log('📰 News update received');
        break;
    }
  }

  private setupMessageHandlers(): void {
    // Обработка подтверждения подписки
    this.financialStream$.pipe(
      tap(message => {
        if (message.type === 'subscribed') {
          this.handleSubscribed(message.symbols);
        } else if (message.type === 'unsubscribed') {
          this.handleUnsubscribed(message.symbols);
        } else if (message.type === 'subscription_error') {
          this.handleSubscriptionError(message.symbols, message.error);
        }
      })
    ).subscribe();
  }

  private handleSubscribed(symbols: string[]): void {
    console.log('✅ Server confirmed subscription to:', symbols);
    // Убираем из ожидающих
    const newPending = this.pendingSubscriptions().filter(s => !symbols.includes(s));
    this.pendingSubscriptions.set(newPending);
    this.patchState(state => ({
      subscribedStocks: [...new Set([...state.subscribedStocks, ...symbols])]
    }));
  }

  private handleUnsubscribed(symbols: string[]): void {
    console.log('✅ Server confirmed unsubscription from:', symbols);
    this.patchState(state => ({
      subscribedStocks: state.subscribedStocks.filter(s => !symbols.includes(s))
    }));
  }

  private handleSubscriptionError(symbols: string[], error: string): void {
    console.error('❌ Subscription failed for:', symbols, error);

    // Убираем из ожидающих (подписка не удалась)
    const newPending = this.pendingSubscriptions().filter(s => !symbols.includes(s));
    this.pendingSubscriptions.set(newPending);
  }

  // Public API
  subscribeToStocks(symbols: string[]): void {
    if (this.stockSubject && !this.stockSubject.closed) {
      console.log('📨 Requesting subscription to:', symbols);

      // Добавляем в ожидающие
      this.pendingSubscriptions.set([...this.pendingSubscriptions(), ...symbols]);

      // Отправляем запрос на сервер
      this.stockSubject.next({ type: 'subscribe', symbols });

      // НЕ обновляем subscribedStocks - ждем подтверждения от сервера!
    } else {
      console.warn('Cannot subscribe - WebSocket not connected');
    }
  }

  unsubscribeFromStocks(symbols: string[]): void {
    if (this.stockSubject && !this.stockSubject.closed) {
      console.log('📨 Requesting unsubscription from:', symbols);

      // Отправляем запрос на сервер
      this.stockSubject.next({ type: 'unsubscribe', symbols });
    }
  }

  readonly reinitConnection = this.effect((start$: Observable<void>) => {
    return start$.pipe(
      throttleTime(3000),
      tap(() => {
        console.log('🔄 Reinitializing connection...');
        this.startConnectionSubj.next();
      })
    );
  });

  readonly websocketState$: Observable<ConnectionStatus> = merge(
    this.openConnectionSubj$.pipe(
      map(() => ({
        status: 'connected' as const,
        message: 'Connected to server',
        timestamp: new Date()
      }))
    ),
    this.websocketError$.pipe(
      map(event => ({
        status: this.getStatusFromCode(event.code),
        message: this.getHumanReadableMessage(event.code, event.reason),
        timestamp: new Date()
      }))
    )
  ).pipe(
    startWith({
      status: 'connecting' as const,
      message: 'Establishing connection...',
      timestamp: new Date()
    }),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  private getStatusFromCode(code: number): 'disconnected' | 'error' {
    return code === 1006 ? 'error' : 'disconnected';
  }

  private getHumanReadableMessage(code: number, reason: string): string {
    const messages: Record<number, string> = {
      1000: 'Connection closed normally',
      1005: 'No status received',
      1006: 'Connection lost. Reconnecting...',
      1011: 'Server error occurred',
      1012: 'Server is restarting'
    };

    return messages[code] || reason || 'Connection issue';
  }
}
