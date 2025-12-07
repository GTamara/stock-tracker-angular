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
import { Subject } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';

@Injectable()
export class WebSocketConnectionFactory {

  createConnection<T>(config: WebSocketConfig): WebSocketSubject<T> {

    return webSocket(config);

    // console.log('🔌 Creating WebSocket to:', config.url);

    // const ws = new WebSocket(config.url, config.protocol);
    // const messagesSubject = new Subject<T>();

    // // Фабрика должна быть единственным источником событий WebSocket
    // // next ппозволено делать только фабрике
    // ws.onopen = (event) => {
    //   console.log('✅ WebSocket opened');
    //   if (config.openObserver) {
    //     config.openObserver.next(event);
    //   }
    // };

    // ws.onmessage = (event) => {
    //   // console.log('📥 Raw message:', event.data);
    //   try {
    //     const data = JSON.parse(event.data);
    //     messagesSubject.next(data as T);
    //   } catch (error) {
    //     console.error('Error parsing message:', error);
    //   }
    // };

    // ws.onerror = (error) => {
    //   console.error('❌ WebSocket error:', error);
    // };

    // ws.onclose = (event) => {
    //   console.log('🔌 WebSocket closed:', event.code, event.reason);
    //   if (config.closeObserver) {
    //     config.closeObserver.next(event);
    //   }
    //   messagesSubject.complete();
    // };

    // return {
    //   messages$: messagesSubject.asObservable(),
    //   send: (data: any) => {
    //     if (ws.readyState === WebSocket.OPEN) {
    //       ws.send(JSON.stringify(data));
    //     }
    //   },
    //   disconnect: () => {
    //     ws.close();
    //   },
    //   isConnected: () => ws.readyState === WebSocket.OPEN
    // };
  }
}
