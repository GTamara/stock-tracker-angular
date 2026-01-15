import { Subject } from 'rxjs';
import { EFinancialInstrumentCategories, Instrument } from '../../models/financial-instrument';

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

export const WSConnectionStatuses = {
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  DISCONNECTED: 'disconnected',
  ERROR: 'error'
} as const;

export type WSConnectionStatus = typeof WSConnectionStatuses[keyof typeof WSConnectionStatuses];
//'connecting' | 'connected' | 'disconnected' | 'error';

export interface WSConnectionState {
  status: WSConnectionStatus;
  message: string;
  timestamp: Date;
}

export enum EMessageType {
  // Запросы подписки (frontend → backend)
  SUBSCRIBE_ALL = 'SUBSCRIBE_ALL',
  UNSUBSCRIBE_ALL = 'UNSUBSCRIBE_ALL',

  SUBSCRIBE_CATEGORIES = 'SUBSCRIBE_CATEGORIES',
  SUBSCRIBE_SYMBOLS = 'SUBSCRIBE_SYMBOLS',

  UNSUBSCRIBE_SYMBOLS = 'UNSUBSCRIBE_SYMBOLS',

  // Ответы на подписку (backend → frontend)
  SUBSCRIBED_CATEGORIES = 'SUBSCRIBED_CATEGORIES', // На категории
  SUBSCRIBED_SYMBOLS = 'SUBSCRIBED_SYMBOLS',       // На символы

  // Данные
  PRICE_UPDATE = 'PRICE_UPDATE',
  INITIAL_DATA = 'INITIAL_DATA',

  // Соединение
  CONNECTED = 'CONNECTED',
  CLOSE = 'CLOSE',
  DISCONNECTED = 'DISCONNECTED',
  PING = 'PING',
  PONG = 'PONG',
  ERROR = 'ERROR'
}

export type SourceInstrumentsDataByCategory = Record<EFinancialInstrumentCategories, Instrument[] | undefined>;

