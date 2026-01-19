import { Component, computed, input } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { WSConnectionStatus } from '@core/services/websocket/types';

@Component({
  selector: 'app-indicator',
  imports: [
    MatTooltipModule,
  ],
  templateUrl: './indicator.html',
  styleUrl: './indicator.scss',
})
export class IndicatorComponent {

  size = input<number>(30);
  connectionStatus = input<WSConnectionStatus>('disconnected');

  statusText = computed(() => {
    const status = this.connectionStatus();
    switch (status) {
      case 'disconnected':
        return 'Disconnected';
      case 'connecting':
        return 'Connecting...';
      case 'connected':
        return 'Connected';
      case 'error':
        return 'Error';
    }
  });

  protected readonly tooltipText = computed<string>(() => {
    const status = this.connectionStatus();
    switch (status) {
      case 'disconnected':
        return 'Disconnected';
      case 'connecting':
        return 'Connecting...';
      case 'connected':
        return 'Connected';
      case 'error':
        return 'Error';
      default:
        return 'Disconnected';
    }
  });
}
