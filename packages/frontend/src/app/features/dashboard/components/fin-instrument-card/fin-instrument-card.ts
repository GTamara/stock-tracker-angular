import { AsyncPipe } from '@angular/common';
import { Component, computed, inject, input, InputSignal, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { SortField, SortState } from '../../types/fin-instrument-types';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { RouterLink, RouterModule } from "@angular/router";
import { InstrumentCardItemComponent } from '../instrument-card-item/instrument-card-item';
import { MatButtonModule } from '@angular/material/button';
import { FilterMenuComponent } from '@lib/ui/filter-menu/filter-menu';
import { SpinnerComponent } from '@lib/ui/spinner/spinner';
import { EMarkets, Instrument } from '@core/models/financial-instrument';
import { MarketPresentationUIService } from '@shared/services/market-presentation-ui/market-presentation-ui.service';
import { DecoratedLinkComponent } from '@lib/ui/decorated-link/decorated-link';
import { TranslocoPipe } from '@ngneat/transloco';
import { MARKET_PRESENTATION_ICONS } from '@shared/services/market-presentation-ui/market-presentation-ui-constants';

@Component({
  selector: 'app-fin-instrument-card',
  imports: [
    FilterMenuComponent,
    InstrumentCardItemComponent,
    SpinnerComponent,
    DecoratedLinkComponent,

    AsyncPipe,
    RouterLink,
    RouterModule,
    TranslocoPipe,

    MatCardModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
],
  templateUrl: './fin-instrument-card.html',
  styleUrls: [
    './fin-instrument-card.scss',

  ],
})
export class FinInstrumentCard {

  private readonly marketPresentationUI = inject(MarketPresentationUIService);

  private readonly MARKET_PRESENTATION_ICONS = MARKET_PRESENTATION_ICONS;

  data: InputSignal<Instrument[]> = input<Instrument[]>([] as Instrument[]);
  title: InputSignal<string> = input<string>('');
  filterItems: InputSignal<SortField[]> = input<SortField[]>([]);
  isLoading: InputSignal<boolean> = input<boolean>(false);
  routerLink: InputSignal<string> = input.required<string>();
  marketType: InputSignal<EMarkets> = input.required<EMarkets>();

  protected readonly colors = this.marketPresentationUI.colors;

  protected readonly marketUi = computed(() => {
    const marketType = this.marketType();
    const icon = MARKET_PRESENTATION_ICONS[marketType];
    const color = this.colors()[marketType];
    return { icon, color };
  });

  protected readonly isCardExpanded = signal(false);

  sortStateSubj = new BehaviorSubject<SortState>({
    field: {
      title: 'По инструменту',
      code: 'symbol',
    },
    direction: 'asc',
  });

  sortedData$: Observable<Instrument[]> = combineLatest([
    toObservable(this.data),
    this.sortStateSubj,
  ]).pipe(
    map(([data, sortState]) => this.sortData(sortState)),
  );

  onSortChange(sort: SortState) {
    this.sortStateSubj.next(sort);
  }

  // Сортировка данных
  sortData(sort: SortState): Instrument[] {
    const data = [...this.data()];
    const code = sort.field.code;
    data.sort((a, b) => {
      let aValue: any = a[code];
      let bValue: any = b[code];

      if (code === 'symbol') {
        aValue = aValue.toUpperCase();
        bValue = bValue.toUpperCase();
      }

      if (aValue < bValue) {
        return sort.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sort.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    return data;
  }

  toggleExpanded() {
    this.isCardExpanded.update(current => !current);
  }
}
