import { inject, Injectable } from '@angular/core';
import { WebsocketService } from '../../../../core/services/websocket/websocket';

@Injectable({
  providedIn: 'root',
})
export class MarketsFacadeService {

  websocketService = inject(WebsocketService);

}
