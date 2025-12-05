import { inject, Injectable } from '@angular/core';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { tap } from 'rxjs';

@Injectable()
export class DashboardFacadeService {

  private readonly priceWebSocketService = inject(PriceWebSocketService);

  readonly stocks$ = this.priceWebSocketService.stocks$;
  readonly currencies$ = this.priceWebSocketService.currencies$;
  readonly commodities$ = this.priceWebSocketService.commodities$;
  readonly russianIndices$ = this.priceWebSocketService.russianIndices$;
  readonly worldIndices$ = this.priceWebSocketService.worldIndices$;
  readonly crypto$ = this.priceWebSocketService.crypto$;
  readonly bonds$ = this.priceWebSocketService.bonds$;
  readonly etfs$ = this.priceWebSocketService.etfs$;
  readonly isLoading$ = this.priceWebSocketService.isLoading$;

  connectAll() {
    this.priceWebSocketService.connect();
  }

  disconnectAll() {
    this.priceWebSocketService.disconnect();
  }
}
