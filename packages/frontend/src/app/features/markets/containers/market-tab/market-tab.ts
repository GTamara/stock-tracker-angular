import { Component, computed, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ETabTypes } from '../../types';
import { MarketGridComponent } from '../../components/market-grid/market-grid';
import { ActivatedRoute } from '@angular/router';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-market-tab',
  imports: [
    MatIconModule,

    MarketGridComponent,

    AsyncPipe,
  ],
  templateUrl: './market-tab.html',
  styleUrl: './market-tab.scss',
})
export class MarketTabComponent implements OnDestroy, OnInit {

  route: ActivatedRoute = inject(ActivatedRoute);
  // routeParameter = this.route.snapshot.paramMap.get('type');

  title: WritableSignal<string> = signal(
    this.getPageTitle(ETabTypes.STOCKS)
  );

  title$: Observable<string> = new Observable();

  getPageTitle(type: ETabTypes): string {
    const routeParameter = this.route.snapshot.paramMap.get('type');

    if (!routeParameter || !this.isTabTypeGuard(routeParameter)) {
      throw new Error('Tab type not found');
    }
    const titles = {
      [ETabTypes.STOCKS]: 'Stock Market - Real-time Quotes & Analysis',
      [ETabTypes.CURRENCIES]: 'Currency Exchange Rates & Forex Trading',
      [ETabTypes.COMMODITIES]: 'Commodities Prices: Oil, Gold, Metals & More',
      [ETabTypes.WORLD_INDICES]: 'Global Market Indices & World Stock Markets',
      [ETabTypes.RUSSIAN_INDICES]: 'Russian Stock Market Indices & MOEX Analysis',
      [ETabTypes.CRYPTO]: 'Cryptocurrency Prices, Charts & Market Capitalization',
      [ETabTypes.ETFs]: 'ETF (Exchange Traded Funds) Prices & Performance',
      [ETabTypes.BONDS]: 'Bond Market: Government & Corporate Bonds Yields'
    };

    return titles[routeParameter];
  }

  bonds = [
    { symbol: 'SU26238', name: 'ОФЗ 26238', price: 98.50, change: 0.15, yield: 8.20, maturity: '15.09.2038' },
    { symbol: 'SU26237', name: 'ОФЗ 26237', price: 101.20, change: -0.30, yield: 7.80, maturity: '22.05.2035' },
    { symbol: 'SU26230', name: 'ОФЗ 26230', price: 99.80, change: 0.25, yield: 8.05, maturity: '18.11.2032' },
    { symbol: 'SU26229', name: 'ОФЗ 26229', price: 102.50, change: 0.40, yield: 7.60, maturity: '30.03.2030' },
    { symbol: 'RU000A105WQ9', name: 'Газпром 002Р', price: 97.30, change: -0.20, yield: 9.10, maturity: '12.12.2029' },
    { symbol: 'RU000A106YV1', name: 'Сбербанк 001Р', price: 101.80, change: 0.35, yield: 8.40, maturity: '25.07.2031' },
    { symbol: 'RU000A107BM7', name: 'РЖД 001Р', price: 96.90, change: 0.10, yield: 9.30, maturity: '14.10.2033' },
    { symbol: 'RU000A107VJ6', name: 'Роснефть 001Р', price: 99.20, change: -0.15, yield: 8.90, maturity: '05.04.2034' }
  ];

  isTabTypeGuard(tabType: string | null): tabType is ETabTypes {
    if (tabType === null) return false;

    const validTypes = new Set(Object.values(ETabTypes));
    return validTypes.has(tabType as ETabTypes);
  }

  ngOnDestroy(): void {
    console.log('OnDestroy');
  }

  ngOnInit(): void {
    this.title$ = this.route.paramMap.pipe(
      map(params => {
        console.log('params', params);
        const type = params.get('type');

        if (type && this.isTabTypeGuard(type)) {
          this.title.set(this.getPageTitle(type));
          return this.getPageTitle(type);
        } else {
          throw new Error('Tab type not found');
        }

      }),
    )
  }
}
