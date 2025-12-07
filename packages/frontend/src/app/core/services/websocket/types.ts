import { Observable, Subject } from 'rxjs';

// types.ts
export enum EProtocols {
  PRICES_WS = 'prices-ws',
  NEWS_WS = 'news-ws'
}

export interface WebSocketConfig {
  url: string;
  protocol: EProtocols;  // ← обязательный!
  reconnectInterval?: number;
  maxRetries?: number;

  // Для статуса соединения (лампочка)
  openObserver?: Subject<Event>;
  closeObserver?: Subject<CloseEvent>;
}

export interface ConnectionStatus {
  status: 'connecting' | 'connected' | 'disconnected' | 'error';
  message: string;
  timestamp: Date;
}

// export interface WebSocketConnection<T = any> {
//   messages$: Observable<T>;
//   send: (data: any) => void;
//   disconnect: () => void;
//   isConnected: () => boolean;
// }

export enum MessageType {
  SUBSCRIBE = 'SUBSCRIBE',
  UNSUBSCRIBE = 'UNSUBSCRIBE',
  CONNECTION = 'CONNECTION',
  CONNECTED = 'CONNECTED',
  DISCONNECTED = 'DISCONNECTED',
  INITIAL_DATA = 'INITIAL_DATA',
  SUBSCRIBED_SYMBOLS = 'SUBSCRIBED_SYMBOLS',
  PING = 'PING',
  PONG = 'PONG',
  CLOSE = 'CLOSE',
  ERROR = 'ERROR',
  PRICE_UPDATE = 'PRICE_UPDATE',

}
