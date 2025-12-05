// import { inject, Injectable } from '@angular/core';
// import { BaseWebSocketService } from './websocket-connection-factory';

// @Injectable()
// export class NewsWebSocketService {
//   private baseWebSocket = inject(BaseWebSocketService);

//   // Используем композицию вместо наследования
//   readonly connected$ = this.baseWebSocket.connected$;

//   subscribeToSymbols(symbols: string[]) {
//     this.baseWebSocket.connect('/ws/prices');
//     // своя логика
//   }
// }
