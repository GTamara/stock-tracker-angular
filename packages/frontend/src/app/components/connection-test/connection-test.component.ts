import { Component, inject, OnInit } from '@angular/core';
import { JsonPipe, AsyncPipe } from '@angular/common';
import { WebsocketService } from '../../core/services/websocket/websocket';
import { MatButtonModule } from '@angular/material/button';
import { ThemeTogglerComponent } from '../../layout/components/theme-toggler/theme-toggler';

@Component({
  selector: 'app-connection-test',
  imports: [
    AsyncPipe,
    JsonPipe,

    MatButtonModule,

    ThemeTogglerComponent,
  ],
  template: `<app-theme-toggler />
    <div class="status-indicator" [class]="{
        'status-indicator__ok': !(websocketState$ | async)?.code,
				'status-indicator__error': (websocketState$ | async)?.code,
      }">
      {{websocketState$ | async | json}}
    </div>

    <div>
      <strong>Subscribed stocks:</strong>
      {{ subscribedStocks$ | async | json }}
    </div>
    @if (pendingSubscriptions().length > 0) {
    <div class="pending">
      <strong>Pending subscriptions:</strong>
      {{ pendingSubscriptions() | json }}
    </div>
    }


    <button (click)="subscribe(['SBER', 'GAZP'])">Subscribe to Russian Stocks</button>
    <button (click)="unsubscribe(['SBER'])">Unsubscribe from SBER</button>
    <button (click)="reconnect()">Reconnect</button>
    <button (click)="disconnect()">Discoтnect</button>
  <button mat-flat-button class="Primary">Primary</button>
  <button mat-flat-button class="tertiary">Tertiary</button>
  <button mat-flat-button class="secondary">secondary</button>
  <button mat-flat-button class="error">Error</button>
  <button mat-flat-button class="neutral">neutral</button>

    @if (lastMessage(); as message) {
      <pre>Last message: {{ message | json }}</pre>
    }
  `,
  styles: [`
    .status-indicator { font-size: 24px; }
    .connected { color: green; }
    .disconnected { color: gray; }
    // .error { color: red; }
    .pending { color: orange; }

    .status-indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      display: inline-block;
    }
    .status-indicator__ok { background-color: green; }
    .status-indicator__error { background-color: red; }
  `]
})
export class ConnectionTestComponent {
  private wsService = inject(WebsocketService);

  // connectionStatus = this.wsService.connectionStatus;
  websocketState$ = this.wsService.websocketState$;
  lastMessage = this.wsService.lastMessage;
  pendingSubscriptions = this.wsService.pendingSubscriptions;
  subscribedStocks$ = this.wsService.subscribedStocks$;

  subscribe(symbols: string[]) {
    this.wsService.subscribeToStocks(symbols);
  }

  unsubscribe(symbols: string[]) {
    this.wsService.unsubscribeFromStocks(symbols);
  }

  reconnect() {
    this.wsService.reinitConnection();
  }

  disconnect() {
    this.wsService.disconnect();
  }
}
