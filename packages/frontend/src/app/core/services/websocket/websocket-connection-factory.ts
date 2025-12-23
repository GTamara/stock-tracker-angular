// import { Injectable } from '@angular/core';
// import { WebSocketConfig, WebSocketConnection } from './types';
// import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
// import { catchError, EMPTY, share } from 'rxjs';

// @Injectable()
// export class WebSocketConnectionFactory {

//   createConnection<T>(config: WebSocketConfig): WebSocketConnection<T> {
//     const connectionSubject: WebSocketSubject<T> = webSocket(config);
//     const messages$ = connectionSubject.pipe(
//     catchError(error => {
//       console.error('WebSocket error:', error);
//       return EMPTY; // Не падаем
//     }),
//     share() // Множественные подписки
//   );

//     return {
//       messages$,
//       send: (data: any) => {
//         if (!connectionSubject.closed) {
//           connectionSubject.next(data);
//         }
//       },
//       // complete():
//       // WebSocket отправляет код закрытия 1000 (нормальное закрытие)
//       // connectionSubject.closed становится true
//       // Все подписчики получают complete событие
//       // Память освобождается
//       disconnect: () => {
//         // необязательная проверка, можно убрать. Если соединение уже закрыто, ошибки не будет
//         if (!connectionSubject.closed) {
//           connectionSubject.complete();
//         }
//       },
//       isConnected: () => !connectionSubject.closed
//     }
//   }
// }

// websocket-connection-factory.ts
import { Injectable } from '@angular/core';
import { WebSocketConfig } from './types';
import { webSocket } from 'rxjs/webSocket';

@Injectable()
export class WebSocketConnectionFactory {

  createConnection<T>(config: WebSocketConfig) {
    return webSocket<T>(config);
  }
}
