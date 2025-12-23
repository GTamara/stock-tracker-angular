import { catchError, distinctUntilChanged, EMPTY, filter, map, merge, Observable, shareReplay, startWith, Subject, take, tap } from 'rxjs';
import { EMessageType, WSConnectionState } from './types';
import { WebSocketSubject } from 'rxjs/webSocket';
import { EventType } from '@angular/router';

export function createTransportConnectionStatus(
  open$: Observable<Event>,
  close$: Observable<CloseEvent>,
  url: string
): Observable<WSConnectionState> {
  return merge(
    open$.pipe(
      map(() => ({
        url,
        status: 'connected' as const,
        message: 'Connected to server',
        timestamp: new Date()
      }))
    ),
    close$.pipe(
      map(event => ({
        url,
        status: getStatusFromCode(event.code),
        message: getHumanReadableMessage(event.code, event.reason),
        timestamp: new Date()
      }))
    )
  ).pipe(
    startWith({
      url,
      status: 'connecting' as const,
      message: 'Establishing connection...',
      timestamp: new Date()
    }),
    catchError(() => {
      console.error('WebSocket connection error');
      return EMPTY
    }),
    shareReplay(1)
  );
}

// export function createIsConnectionReady<T extends { type: EMessageType }>(
//   messages$: Observable<T>,
//   closeObserver: Subject<CloseEvent>
// ): Observable<boolean> {
//   return merge(
//     messages$.pipe(
//       tap(msg => console.log('TAP', msg)),
//       filter(msg => msg.type === EMessageType.CONNECTED),
//       map(() => true),
//       distinctUntilChanged(),
//     ),
//     closeObserver.pipe(
//       map(() => false),
//       distinctUntilChanged(),
//     ),
//   ).pipe(
//     tap(x => console.log('isConnectionReady', x)),
//   );
// }

function getStatusFromCode(code: number): WSConnectionState['status'] {
  if (code === 1000) return 'disconnected';
  if (code === 1006) return 'error';
  return 'error';
}

function getHumanReadableMessage(code: number, reason: string): string {
  const messages: Record<number, string> = {
    1000: 'Connection closed normally',
    1005: 'No status received',
    1006: 'Connection lost. Reconnecting...',
    1011: 'Server error occurred',
    1012: 'Server is restarting'
  };

  return messages[code] || reason || 'Connection issue';
}

export function isConnected<T>(socketSubj: WebSocketSubject<T> | null): boolean {
  return socketSubj !== null && !socketSubj.closed;
}
