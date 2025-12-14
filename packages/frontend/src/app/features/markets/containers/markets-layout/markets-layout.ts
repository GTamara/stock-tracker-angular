import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { ETabTypes } from '../../types';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { ERoute } from '../../../../routing/types';
import { MatIconModule } from '@angular/material/icon';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { WebSocketConnectionFactory } from '../../../../core/services/websocket/websocket-connection-factory';
import { MarketsFacadeService } from '../../services/markets-facade/markets-facade';

type Tab = {
  type: ETabTypes;
  label: string;
  icon?: string;
}

@Component({
  selector: 'app-markets-layout',
  imports: [
    RouterOutlet,
    RouterModule,

    MatTabsModule,
    MatIconModule,
  ],
  providers: [
    WebSocketConnectionFactory,
    PriceWebSocketService,
    MarketsFacadeService,
  ],
  templateUrl: './markets-layout.html',
  styleUrl: './markets-layout.scss',
})
export class MarketsLayoutComponent implements OnInit {

  private readonly marketsFacade = inject(MarketsFacadeService);

  activeTabIndex: WritableSignal<number> = signal(0);
  router = inject(Router);

  ngOnInit(): void {
    this.marketsFacade.startMarketFeed();
  }

  tabs: Tab[] = [
    {
      type: ETabTypes.STOCKS,
      label: 'Stocks',
      icon: 'trending_up',
    },
    {
      type: ETabTypes.CURRENCIES,
      label: 'Currencies',
      icon: 'currency_exchange',
    },
    {
      type: ETabTypes.COMMODITIES,
      label: 'Commodities',
      icon: 'agriculture',
    },
    {
      type: ETabTypes.WORLD_INDICES,
      label: 'World Indices',
      icon: 'public',
    },
    {
      type: ETabTypes.RUSSIAN_INDICES,
      label: 'Russian Indices',
      icon: 'emoji_flags',
    },
    {
      type: ETabTypes.CRYPTO,
      label: 'Crypto',
      icon: 'currency_bitcoin',
    },
    {
      type: ETabTypes.ETFs,
      label: 'ETFs',
      icon: 'stacked_line_chart',
    },
    {
      type: ETabTypes.BONDS,
      label: 'Bonds',
      icon: 'corporate_fare',
    },
  ];

  onTabChange(event: MatTabChangeEvent): void {
    this.activeTabIndex.set(event.index);
    const tab = this.tabs[event.index].type;
    this.router.navigate([ERoute.MARKETS, tab]);
  }
}
