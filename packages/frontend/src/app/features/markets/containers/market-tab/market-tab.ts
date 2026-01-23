import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ETabTypes } from '../../types';
import { ActivatedRoute } from '@angular/router';
import { catchError, combineLatest, EMPTY, map, Observable, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MarketsFacadeService } from '../../services/markets-facade/markets-facade';
import { MarketStatisticsComponent } from '../../components/market-statistics/market-statistics';
import { EMarkets, Instrument } from '@core/models/financial-instrument';
import { MarketGridComponent } from '@shared/features/market-grid/containers/market-grid/market-grid';
import { SpinnerComponent } from '@lib/ui/spinner/spinner';
import { GridConfig } from '@shared/features/market-grid/containers/market-grid/data-grid-config';
import { TranslocoPipe } from '@ngneat/transloco';

// Пример discriminated union автоматически сужает тип в каждом @case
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
    TranslocoPipe,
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
  readonly category$: Observable<EMarkets>
    = this.facadeService.category$;

  readonly title$: Observable<string> = this.facadeService.currentTab$.pipe(
    map(tab => this.getActiveTabTitle(tab)),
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

  getActiveTabTitle(type: ETabTypes): string {

    const titles = {
      [ETabTypes.STOCKS]: 'marketType.long.stocks',
      [ETabTypes.CURRENCIES]: 'marketType.long.currencies',
      [ETabTypes.COMMODITIES]: 'marketType.long.commodities',
      [ETabTypes.WORLD_INDEXES]: 'marketType.long.worldIndices',
      [ETabTypes.RUSSIAN_INDEXES]: 'marketType.long.russianIndices',
      [ETabTypes.CRYPTO]: 'marketType.long.crypto',
      [ETabTypes.ETFs]: 'marketType.long.etfs',
      [ETabTypes.BONDS]: 'marketType.long.bonds',
    };

    return titles[type];
  }
}
