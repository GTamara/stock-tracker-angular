import { Component, inject } from '@angular/core';
import { PriceWebSocketService } from '../../../core/services/websocket/price-websocket';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { WebSocketStateService } from '../../../core/services/websocket/websocket-state.service';
import { IndicatorComponent } from '../../../lib/ui/indicator/indicator';

@Component({
  selector: 'app-connection-status',
  imports: [
    AsyncPipe,

    IndicatorComponent,
  ],
  templateUrl: './connection-status.html',
  styleUrl: './connection-status.scss',
})
export class ConnectionStatusComponent {

  wsStateService = inject(WebSocketStateService);
  connectionStatus$ = this.wsStateService.wsConnectionState$;
  // isConnectionReady$ = this.wsStateService.isConnectionReady$;
}
