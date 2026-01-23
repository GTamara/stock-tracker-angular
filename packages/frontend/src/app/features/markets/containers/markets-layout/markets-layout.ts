import { Component, computed, effect, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';
import { ETabTypes } from '../../types';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MarketsFacadeService } from '../../services/markets-facade/markets-facade';
import { WebSocketConnectionFactory } from '@core/services/websocket/websocket-connection-factory';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';
import { EMarkets } from '@core/models/financial-instrument';
import { CATEGORY_URL_PARAMETER } from '@routing/constants';
import { ERoute } from '@routing/types';
import { MarketPresentationUIService } from '@shared/services/market-presentation-ui/market-presentation-ui.service';
import { MARKET_PRESENTATION_ICONS, MARKET_PRESENTATION_SHORT_TITLES } from '@shared/constants/market-presentation-ui-constants';
import { TranslocoPipe } from '@ngneat/transloco';

type Tab = {
  type: ETabTypes;
  label: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-markets-layout',
  imports: [
    RouterOutlet,
    RouterModule,
    TranslocoPipe,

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
  private readonly marketUi = inject(MarketPresentationUIService);

  activeTabIndex: WritableSignal<number> = signal(0);
  router = inject(Router);
  route = inject(ActivatedRoute);

  constructor() {
    effect(() => {
      const paramMap = this.route.firstChild?.snapshot.paramMap || this.route.snapshot.paramMap;
      const currentRouteParameter = paramMap.get(CATEGORY_URL_PARAMETER);

      this.activeTabIndex.set(this.tabs().findIndex(tab => tab.type === currentRouteParameter));
    })
  }

  ngOnInit(): void {
    this.marketsFacade.startMarketFeed();
  }

  protected readonly tabs = computed<Tab[]>(() => {
    const colors = this.marketUi.colors();

    return [
      {
        type: ETabTypes.STOCKS,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.STOCKS],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.STOCKS],
        color: colors[EMarkets.STOCKS],
      },
      {
        type: ETabTypes.CURRENCIES,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.CURRENCIES],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.CURRENCIES],
        color: colors[EMarkets.CURRENCIES],
      },
      {
        type: ETabTypes.COMMODITIES,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.COMMODITIES],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.COMMODITIES],
        color: colors[EMarkets.COMMODITIES],
      },
      {
        type: ETabTypes.WORLD_INDEXES,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.WORLD_INDEXES],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.WORLD_INDEXES],
        color: colors[EMarkets.WORLD_INDEXES],
      },
      {
        type: ETabTypes.RUSSIAN_INDEXES,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.RUSSIAN_INDEXES],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.RUSSIAN_INDEXES], // 'emoji_flags'
        color: colors[EMarkets.RUSSIAN_INDEXES],
      },
      {
        type: ETabTypes.CRYPTO,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.CRYPTO],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.CRYPTO],
        color: colors[EMarkets.CRYPTO],
      },
      {
        type: ETabTypes.ETFs,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.ETFs],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.ETFs], // 'stacked_line_chart'
        color: colors[EMarkets.ETFs],
      },
      {
        type: ETabTypes.BONDS,
        label: MARKET_PRESENTATION_SHORT_TITLES[EMarkets.BONDS],
        icon: MARKET_PRESENTATION_ICONS[EMarkets.BONDS],
        color: colors[EMarkets.BONDS],
      },
    ];
  });

  onTabChange(event: MatTabChangeEvent): void {
    this.activeTabIndex.set(event.index);
    const tab = this.tabs()[event.index].type;
    this.router.navigate([ERoute.MARKETS, tab]);
  }
}
