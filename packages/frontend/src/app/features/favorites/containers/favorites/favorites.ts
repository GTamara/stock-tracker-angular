import { Component, computed, inject, OnInit, Signal } from '@angular/core';
import { FavoritesFacadeService } from '../../services/favorites-facade/favorites-facade';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { SpinnerComponent } from '@lib/ui/spinner/spinner';
import { MarketGridComponent } from '@shared/features/market-grid/containers/market-grid/market-grid';
import { WebSocketConnectionFactory } from '@core/services/websocket/websocket-connection-factory';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';
import { EMarkets, Instrument } from '@core/models/financial-instrument';
import { MarketPresentationUIService } from '@shared/services/market-presentation-ui/market-presentation-ui.service';
import { MARKET_PRESENTATION_ICONS } from '@shared/services/market-presentation-ui/market-presentation-ui-constants';

@Component({
  selector: 'app-favorites',
  imports: [
    MarketGridComponent,
    SpinnerComponent,

    AsyncPipe,

    MatIconModule,
  ],
  viewProviders: [
    WebSocketConnectionFactory,  // 1. Фабрика
    PriceWebSocketService,       // 2. Сервис который использует фабрику
    FavoritesFacadeService,      // 3. Фасад который использует сервис
  ],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class FavoritesTabComponent implements OnInit {

  facadeService = inject(FavoritesFacadeService);
  private readonly marketPresentationUI = inject(MarketPresentationUIService);

  protected readonly marketUiColors: Signal<Readonly<Record<EMarkets, string>>> = this.marketPresentationUI.colors;
  MARKET_PRESENTATION_ICONS: Readonly<Record<EMarkets, string>> = MARKET_PRESENTATION_ICONS;

  readonly data$
    = this.facadeService.data$.pipe(
    map(items => Object.entries(items).map(([category, instruments]) => {
        return [
          category as EMarkets,
          instruments] as [EMarkets, Instrument[] | undefined
        ];
      })),
  );
  readonly isLoading$ = this.facadeService.isLoading$;
  readonly error$ = this.facadeService.error$;
  readonly lastUpdatedTimestamp$ = this.facadeService.lastUpdatedTimestamp$;

  ngOnInit(): void {
    this.facadeService.connect();
  }

  readonly titlesMap: Map<EMarkets, string> = new Map([
    [EMarkets.STOCKS, 'Stocks'],
    [EMarkets.COMMODITIES, 'Commodities'],
    [EMarkets.CURRENCIES, 'Currencies'],
    [EMarkets.RUSSIAN_INDEXES, 'Russian Indices'],
    [EMarkets.WORLD_INDICES, 'World Indices'],
    [EMarkets.CRYPTO, 'Crypto'],
    [EMarkets.BONDS, 'Bonds'],
    [EMarkets.ETFs, 'ETFs'],
  ]);
}
