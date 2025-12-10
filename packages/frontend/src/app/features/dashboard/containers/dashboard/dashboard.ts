import { Component, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FinInstrumentCard } from '../../components/fin-instrument-card/fin-instrument-card';
import { DashboardFacadeService } from '../../services/dashboard-facade/dashboard-facade';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { WebSocketConnectionFactory } from '../../../../core/services/websocket/websocket-connection-factory';
import { SortField } from '../../types/fin-instrument-types';
import { LocaleService } from '../../../../core/services/locale/locale';
import { ERoute } from '../../../../routing/types';
import { ETabTypes } from '../../../markets/types';

interface FinancialInstrument {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  unit?: string; // для валют и сырья
  region?: string;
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
export class DashboardComponent implements OnDestroy {

  private readonly dashboardFacadeService = inject(DashboardFacadeService);
  private readonly localeService = inject(LocaleService);

  readonly stocks$ = this.dashboardFacadeService.stocks$;
  readonly currencies$ = this.dashboardFacadeService.currencies$;
  readonly commodities$ = this.dashboardFacadeService.commodities$;
  readonly russianIndices$ = this.dashboardFacadeService.russianIndices$;
  readonly worldIndices$ = this.dashboardFacadeService.worldIndices$;
  readonly crypto$ = this.dashboardFacadeService.crypto$;
  readonly bonds$ = this.dashboardFacadeService.bonds$;
  readonly etfs$ = this.dashboardFacadeService.etfs$;
  readonly isLoading$ = this.dashboardFacadeService.isLoading$;

  ERoute = ERoute;
  ETabTypes = ETabTypes;

  constructor() {
    this.dashboardFacadeService.connectAll();
  }

  filterItems: SortField[] = [
    { title: 'По инструменту', code: 'symbol' },
    { title: 'По цене', code: 'price' },
    { title: 'По изменению', code: 'change' },
    { title: 'По изменению %', code: 'changePercent' },
    { title: 'По объему', code: 'volume' },

  ];

  // Форматирование цены
  formatPrice(price: number, symbol?: string): string {
    if (price < 10 && price > -10 && price !== 0) {
      return price.toFixed(4);
    }
    return price.toFixed(2);
  }

  // Получение единицы измерения для отображения
  getUnit(instrument: FinancialInstrument): string {
    if (instrument.unit) {
      return instrument.unit;
    }
    return this.localeService.currencySymbol();
  }

  formatIndexPrice(price: number): string {
    // Для очень больших значений (индексы)
    let minimumFractionDigits: number,
      maximumFractionDigits: number;
    if (price >= 100000) {
      minimumFractionDigits = 0,
        maximumFractionDigits = 0;
    }

    // Для средних значений
    if (price >= 1000) {
      minimumFractionDigits = 0;
      maximumFractionDigits = 0;
    }

    // Для дробных значений
    if (price >= 100) {
      minimumFractionDigits = 1;
      maximumFractionDigits = 1;
    }
    // Для маленьких значений
    minimumFractionDigits = 2;
    maximumFractionDigits = 2;

    return price.toLocaleString(
      this.localeService.locale(),
      {
        minimumFractionDigits,
        maximumFractionDigits,
      }
    );
  }

  ngOnDestroy(): void {
    this.dashboardFacadeService.disconnectAll();
  }
}
