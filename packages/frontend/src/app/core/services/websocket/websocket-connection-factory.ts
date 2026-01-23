import { Injectable } from '@angular/core';
import { WebSocketConfig } from './types';
import { webSocket } from 'rxjs/webSocket';

@Injectable()
export class WebSocketConnectionFactory {

  createConnection<T>(config: WebSocketConfig) {
    return webSocket<T>(config);
  }
}
