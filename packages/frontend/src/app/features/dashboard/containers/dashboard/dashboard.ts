import { Component, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FinInstrumentCard } from '../../components/fin-instrument-card/fin-instrument-card';
import { DashboardFacadeService } from '../../services/dashboard-facade/dashboard-facade';
import { SortField } from '../../types/fin-instrument-types';
import { ETabTypes } from '../../../markets/types';
import { LocaleService } from '@core/services/locale/locale';
import { WebSocketConnectionFactory } from '@core/services/websocket/websocket-connection-factory';
import { PriceWebSocketService } from '@core/services/websocket/price-websocket';
import { ERoute } from '@routing/types';
import { EMarkets, Instrument } from '@core/models/financial-instrument';
import { Observable } from 'rxjs';

type DashboardCard = {
  marketType: EMarkets;
  data: Observable<Instrument[] | undefined>;
  title: string;
  routerLink: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    FinInstrumentCard,
  ],
  providers: [
    WebSocketConnectionFactory,
    PriceWebSocketService,
    DashboardFacadeService,
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {

  private readonly dashboardFacadeService = inject(DashboardFacadeService);
  private readonly localeService = inject(LocaleService);

  readonly stocks$ = this.dashboardFacadeService.stocks$;
  readonly currencies$ = this.dashboardFacadeService.currencies$;
  readonly commodities$ = this.dashboardFacadeService.commodities$;
  readonly russianIndexes$ = this.dashboardFacadeService.russianIndexes$;
  readonly worldIndices$ = this.dashboardFacadeService.worldIndices$;
  readonly crypto$ = this.dashboardFacadeService.crypto$;
  readonly bonds$ = this.dashboardFacadeService.bonds$;
  readonly etfs$ = this.dashboardFacadeService.etfs$;
  readonly isLoading$ = this.dashboardFacadeService.isLoading$;

  ERoute = ERoute;
  ETabTypes = ETabTypes;
  EMarkets = EMarkets;

  filterItems: SortField[] = [
    { title: 'По инструменту', code: 'symbol' },
    { title: 'По цене', code: 'price' },
    { title: 'По изменению', code: 'change' },
    { title: 'По изменению %', code: 'changePercent' },
    { title: 'По объему', code: 'volume' },

  ];

  ngOnInit(): void {
    this.dashboardFacadeService.connectAndSubscribe();
  }

  protected readonly dashboardCardData = computed<DashboardCard[]>(() => {
    return [
      {
        marketType: EMarkets.STOCKS,
        title: 'marketType.short.stocks',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.STOCKS}`,
        data: this.stocks$
      },
      {
        marketType: EMarkets.CURRENCIES,
        title: 'marketType.short.currencies',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.CURRENCIES}`,
        data: this.currencies$
      },
      {
        marketType: EMarkets.COMMODITIES,
        title: 'marketType.short.commodities',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.COMMODITIES}`,
        data: this.commodities$
      },
      {
        marketType: EMarkets.RUSSIAN_INDEXES,
        title: 'marketType.short.russianIndices',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.RUSSIAN_INDEXES}`,
        data: this.russianIndexes$
      },
      {
        marketType: EMarkets.WORLD_INDEXES,
        title: 'marketType.short.worldIndices',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.WORLD_INDEXES}`,
        data: this.worldIndices$
      },
      {
        marketType: EMarkets.CRYPTO,
        title: 'marketType.short.crypto',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.CRYPTO}`,
        data: this.crypto$
      },
      {
        marketType: EMarkets.ETFs,
        title: 'marketType.short.etfs',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.ETFs}`,
        data: this.etfs$
      },
      {
        marketType: EMarkets.BONDS,
        title: 'marketType.short.bonds',
        routerLink: `/${ERoute.MARKETS}/${ETabTypes.BONDS}`,
        data: this.bonds$
      },
    ]
  })
}
