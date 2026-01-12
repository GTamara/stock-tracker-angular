import { Component, effect, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';
import { ETabTypes } from '../../types';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { ERoute } from '../../../../routing/types';
import { MatIconModule } from '@angular/material/icon';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { WebSocketConnectionFactory } from '../../../../core/services/websocket/websocket-connection-factory';
import { MarketsFacadeService } from '../../services/markets-facade/markets-facade';
import { CATEGORY_URL_PARAMETER } from '../../../../routing/constants';
import { getCategoryDisplayName } from '../../../../shared/utils/get-category-display-name';
import { EFinancialInstrumentCategories } from '../../../../core/models/financial-instrument';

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

  private readonly tabType = signal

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
      label: getCategoryDisplayName(EFinancialInstrumentCategories.STOCKS), // 'Stocks',
      icon: 'trending_up',
    },
    {
      type: ETabTypes.CURRENCIES,
      label: getCategoryDisplayName(EFinancialInstrumentCategories.CURRENCIES), // 'Currencies',
      icon: 'currency_exchange',
    },
    {
      type: ETabTypes.COMMODITIES,
      label: getCategoryDisplayName(EFinancialInstrumentCategories.COMMODITIES), // 'Commodities',
      icon: 'agriculture',
    },
    {
      type: ETabTypes.WORLD_INDICES,
      label: getCategoryDisplayName(EFinancialInstrumentCategories.WORLD_INDICES), // 'World Indices',
      icon: 'public',
    },
    {
      type: ETabTypes.RUSSIAN_INDICES,
      label: getCategoryDisplayName(EFinancialInstrumentCategories.RUSSIAN_INDEXES), // 'Russian Indices',
      icon: 'emoji_flags',
    },
    {
      type: ETabTypes.CRYPTO,
      label: getCategoryDisplayName(EFinancialInstrumentCategories.CRYPTO), // 'Crypto',
      icon: 'currency_bitcoin',
    },
    {
      type: ETabTypes.ETFs,
      label: getCategoryDisplayName(EFinancialInstrumentCategories.ETFs), // 'ETFs',
      icon: 'stacked_line_chart',
    },
    {
      type: ETabTypes.BONDS,
      label: getCategoryDisplayName(EFinancialInstrumentCategories.BONDS), // 'Bonds',
      icon: 'corporate_fare',
    },
  ];

  onTabChange(event: MatTabChangeEvent): void {
    this.activeTabIndex.set(event.index);
    const tab = this.tabs[event.index].type;
    this.router.navigate([ERoute.MARKETS, tab]);
  }
}
