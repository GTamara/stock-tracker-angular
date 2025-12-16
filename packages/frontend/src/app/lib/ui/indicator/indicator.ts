import { Component, computed, input, signal, WritableSignal } from '@angular/core';
import { WSConnectionStatus, WSConnectionStatuses } from '../../../core/services/websocket/types';
import { MatTooltipModule } from '@angular/material/tooltip';
import { IndicatorSize } from './types';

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
  status = input<WSConnectionStatus>('disconnected');

  statusText = computed(() => {
    const status = this.status();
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

  ngAfterViewInit() {
    // setTimeout(() => this.status.set('error'), 3000);
  }

  // get sizeValue(): string | null {
  //   return typeof this.size() === 'number' ? `${this.size()}px` : null;
  // }

  // get sizeClass(): IndicatorSize | null {
  //   const size = this.size();
  //   const sizes: IndicatorSize[] = ['small', 'medium', 'large'];

  //   if (typeof size === 'number') {
  //     return null;
  //   }
  //   return (sizes as string[]).includes(size.toString()) ? size : null;
  // }

  get tooltipText(): string {
    const status = this.status();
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
  }
}
