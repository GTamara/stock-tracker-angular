import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, merge, Observable, of, shareReplay, startWith } from 'rxjs';
import { WSConnectionState } from './types';
import { WebSocketSubject } from 'rxjs/webSocket';

@Injectable({ providedIn: 'root' })
export class WebSocketStateService {

  private wsConnectionState = new BehaviorSubject<WSConnectionState>({
    status: 'disconnected',
    message: 'Disconnected',
    timestamp: new Date()
  });

  wsConnectionState$ = this.wsConnectionState.asObservable();

  updateState(state: WSConnectionState) {
    console.log('updateState', state);
    this.wsConnectionState.next(state);
  }

  createTransportConnectionStatus(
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
          status: this.getStatusFromCode(event.code),
          message: this.getHumanReadableMessage(event.code, event.reason),
          timestamp: new Date(),
        }))
      )
    ).pipe(
      startWith({
        url,
        status: 'connecting' as const,
        message: 'Establishing connection...',
        timestamp: new Date()
      }),
      catchError((e) => {
        return of({
          url,
          status: 'error' as const,
          message: 'Connection error: ' + e.message,
          timestamp: new Date()
        });
      }),
      shareReplay(1)
    );
  }

  private getStatusFromCode(code: number): WSConnectionState['status'] {
    if (code === 1000) return 'disconnected';
    if (code === 1006) return 'error';
    return 'error';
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

  isConnected<T>(socketSubj: WebSocketSubject<T> | null): boolean {
    return socketSubj !== null && !socketSubj.closed;
  }
}
