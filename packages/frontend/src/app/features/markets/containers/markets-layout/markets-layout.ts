import { Component, effect, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';
import { ETabTypes } from '../../types';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MarketsFacadeService } from '../../services/markets-facade/markets-facade';
import { WebSocketConnectionFactory } from '@core/services/websocket/websocket-connection-factory';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';
import { EMarkets } from '@core/models/financial-instrument';
import { getCategoryDisplayName } from '@shared/utils/get-category-display-name';
import { CATEGORY_URL_PARAMETER } from '@routing/constants';
import { ERoute } from '@routing/types';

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
  viewProviders: [
    WebSocketConnectionFactory, // 1. Фабрика
    PriceWebSocketService,       // 2. Сервис который использует фабрику
    MarketsFacadeService,      // 3. Фасад который использует сервис
  ],
  templateUrl: './markets-layout.html',
  styleUrl: './markets-layout.scss',
})
export class MarketsLayoutComponent implements OnInit {

  private readonly marketsFacade = inject(MarketsFacadeService);

  activeTabIndex: WritableSignal<number> = signal(0);
  router = inject(Router);
  route = inject(ActivatedRoute);

  constructor () {
    effect(() => {
      const paramMap = this.route.firstChild?.snapshot.paramMap || this.route.snapshot.paramMap;
      const currentRouteParameter = paramMap.get(CATEGORY_URL_PARAMETER);

      this.activeTabIndex.set(this.tabs.findIndex(tab => tab.type === currentRouteParameter));
    })
  }


  ngOnInit(): void {
    this.marketsFacade.startMarketFeed();
  }

  tabs: Tab[] = [
    {
      type: ETabTypes.STOCKS,
      label: getCategoryDisplayName(EMarkets.STOCKS),
      icon: 'trending_up',
    },
    {
      type: ETabTypes.CURRENCIES,
      label: getCategoryDisplayName(EMarkets.CURRENCIES),
      icon: 'currency_exchange',
    },
    {
      type: ETabTypes.COMMODITIES,
      label: getCategoryDisplayName(EMarkets.COMMODITIES),
      icon: 'agriculture',
    },
    {
      type: ETabTypes.WORLD_INDEXES,
      label: getCategoryDisplayName(EMarkets.WORLD_INDEXES),
      icon: 'public',
    },
    {
      type: ETabTypes.RUSSIAN_INDEXES,
      label: getCategoryDisplayName(EMarkets.RUSSIAN_INDEXES),
      icon: 'emoji_flags',
    },
    {
      type: ETabTypes.CRYPTO,
      label: getCategoryDisplayName(EMarkets.CRYPTO),
      icon: 'currency_bitcoin',
    },
    {
      type: ETabTypes.ETFs,
      label: getCategoryDisplayName(EMarkets.ETFs),
      icon: 'stacked_line_chart',
    },
    {
      type: ETabTypes.BONDS,
      label: getCategoryDisplayName(EMarkets.BONDS),
      icon: 'corporate_fare',
    },
  ];

  onTabChange(event: MatTabChangeEvent): void {
    this.activeTabIndex.set(event.index);
    const tab = this.tabs[event.index].type;
    this.router.navigate([ERoute.MARKETS, tab]);
  }
}
