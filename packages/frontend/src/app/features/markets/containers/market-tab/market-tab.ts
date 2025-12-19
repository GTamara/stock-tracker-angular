import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ETabTypes } from '../../types';
import { MarketGridComponent } from '../../../shared-components/market-grid/market-grid';
import { ActivatedRoute } from '@angular/router';
import { catchError, combineLatest, EMPTY, map, Observable } from 'rxjs';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { MarketsFacadeService } from '../../services/markets-facade/markets-facade';
import { GridConfig } from '../../../shared-components/market-grid/data-grid-config';
import { SpinnerComponent } from '../../../../lib/ui/spinner/spinner';

@Component({
  selector: 'app-market-tab',
  imports: [
    MatIconModule,

    MarketGridComponent,
    SpinnerComponent,

    AsyncPipe,
    JsonPipe,
  ],
  templateUrl: './market-tab.html',
  styleUrl: './market-tab.scss',
})
export class MarketTabComponent {

  route: ActivatedRoute = inject(ActivatedRoute);
  facadeService = inject(MarketsFacadeService);

  readonly data$ = this.facadeService.data$;

  readonly title$: Observable<string> = this.facadeService.currentTab$.pipe(
    map(tab => this.getPageTitle(tab)),
    catchError((e) => {
      console.error(e.message);
      return EMPTY;
    }),
  );

  readonly columns$ = this.facadeService.currentTab$.pipe(
    map(tab => {
      const category = this.facadeService.getCategoryByTabType(tab);
      return GridConfig.getColumnsSetByCategory(category);
    }),
  );

  readonly gridState$ = combineLatest([
    this.data$,
    this.columns$
  ]).pipe(
    map(([data, columns]) => {
      console.log(data, columns);
      if (data === undefined || data === null || columns === undefined ) {
        return { type: 'loading' } as const;
      }
      if (columns === null) {
        return { type: 'error', message: 'Ошибка загрузки' } as const;
      }
      return { type: 'loaded', data, columns } as const;
    })
  );

  getPageTitle(type: ETabTypes): string {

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

    return titles[type];
  }
}
