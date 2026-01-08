import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ETabTypes } from '../../types';
import { ActivatedRoute } from '@angular/router';
import { catchError, combineLatest, EMPTY, map, Observable, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MarketsFacadeService } from '../../services/markets-facade/markets-facade';
import { SpinnerComponent } from '../../../../lib/ui/spinner/spinner';
import { MarketStatisticsComponent } from '../../components/market-statistics/market-statistics';
import { EFinancialInstrumentCategories, Instrument } from '../../../../core/models/financial-instrument';
import { MarketGridComponent } from '../../../../shared/features/market-grid/containers/market-grid/market-grid';
import { GridConfig } from '../../../../shared/features/market-grid/containers/market-grid/data-grid-config';

// Пример discriminated union автоматически сужает тип в каждом @case, но важно убрать все ?
type GridState =
  | { type: 'loading' }
  | { type: 'error'; message: string }
  | { type: 'loaded'; data: Instrument[]; columns: Set<keyof Instrument> };

@Component({
  selector: 'app-market-tab',
  imports: [
    MatIconModule,

    MarketGridComponent,
    SpinnerComponent,
    MarketStatisticsComponent,

    AsyncPipe,
  ],
  templateUrl: './market-tab.html',
  styleUrl: './market-tab.scss',
})
export class MarketTabComponent {

  route: ActivatedRoute = inject(ActivatedRoute);
  facadeService = inject(MarketsFacadeService);

  readonly data$: Observable<Instrument[] | undefined>
    = this.facadeService.data$;
  readonly lastUpdatedTimestamp$: Observable<number | undefined>
    = this.facadeService.lastUpdatedTimestamp$;
  readonly category$: Observable<EFinancialInstrumentCategories>
    = this.facadeService.category$;

  readonly title$: Observable<string> = this.facadeService.currentTab$.pipe(
    map(tab => this.getPageTitle(tab)),
    catchError((e) => {
      console.error(e.message);
      return EMPTY;
    }),
  );

  readonly columns$ = this.facadeService.currentTab$.pipe(
    map(tab => {
      const category = this.facadeService.mapUrlParamToCategory(tab);
      return GridConfig.getColumnsSetByCategory(category);
    }),
  );

  readonly gridState$: Observable<GridState> = combineLatest([
    this.data$,
    this.columns$
  ]).pipe(
    map(([data, columns]): GridState => {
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
