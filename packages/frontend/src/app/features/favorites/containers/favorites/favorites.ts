import { Component, inject, OnInit } from '@angular/core';
import { FavoritesFacadeService } from '../../services/favorites-facade/favorites-facade';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { WebSocketConnectionFactory } from '../../../../core/services/websocket/websocket-connection-factory';
import { MarketGridComponent } from '../../../shared-components/market-grid/market-grid';
import { AsyncPipe, KeyValuePipe } from '@angular/common';
import { GridConfig } from '../../../shared-components/market-grid/data-grid-config';
import { SpinnerComponent } from '../../../../lib/ui/spinner/spinner';
import { map, Observable } from 'rxjs';
import { EFinancialInstrumentCategories, FinancialInstrument } from '../../../../core/models/financial-instrument';
import { MatIconModule } from '@angular/material/icon';
// import { GridConfig } from

@Component({
  selector: 'app-favorites',
  imports: [
    MarketGridComponent,
    SpinnerComponent,

    AsyncPipe,

    MatIconModule,
  ],
  providers: [
    FavoritesFacadeService,
    PriceWebSocketService,
    WebSocketConnectionFactory,
  ],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class FavoritesTabComponent implements OnInit {

  facadeService = inject(FavoritesFacadeService);
  readonly data$
    = this.facadeService.data$.pipe(
    map(items => Object.entries(items).map(([category, instruments]) => {
        return [
          category as EFinancialInstrumentCategories,
          instruments] as [EFinancialInstrumentCategories, FinancialInstrument[] | undefined
        ];
      })),
  );
  readonly isLoading$ = this.facadeService.isLoading$;
  readonly error$ = this.facadeService.error$;
  readonly GridConfig = GridConfig;

  ngOnInit(): void {
    this.facadeService.connectAndSubscribe();
  }

  readonly titlesMap: Map<EFinancialInstrumentCategories, string> = new Map([
    [EFinancialInstrumentCategories.STOCKS, 'Stocks'],
    [EFinancialInstrumentCategories.COMMODITIES, 'Commodities'],
    [EFinancialInstrumentCategories.CURRENCIES, 'Currencies'],
    [EFinancialInstrumentCategories.RUSSIAN_INDICES, 'Russian Indices'],
    [EFinancialInstrumentCategories.WORLD_INDICES, 'World Indices'],
    [EFinancialInstrumentCategories.CRYPTO, 'Crypto'],
    [EFinancialInstrumentCategories.BONDS, 'Bonds'],
    [EFinancialInstrumentCategories.ETFs, 'ETFs'],
  ]);

  readonly categoryIcons: Map<EFinancialInstrumentCategories, string> = new Map([
    [EFinancialInstrumentCategories.STOCKS, 'trending_up'],
    [EFinancialInstrumentCategories.COMMODITIES, 'local_shipping'],
    [EFinancialInstrumentCategories.CURRENCIES, 'attach_money'],
    [EFinancialInstrumentCategories.RUSSIAN_INDICES, 'trending_up'],
    [EFinancialInstrumentCategories.WORLD_INDICES, 'trending_up'],
    [EFinancialInstrumentCategories.CRYPTO, 'trending_up'],
    [EFinancialInstrumentCategories.BONDS, 'trending_up'],
    [EFinancialInstrumentCategories.ETFs, 'trending_up'],
  ]);
}
