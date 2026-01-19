import { AsyncPipe } from '@angular/common';
import { Component, inject, input, InputSignal, signal } from '@angular/core';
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
import { Instrument } from '@core/models/financial-instrument';
import { MarketPresentationColorsService } from '@shared/services/market-presentation-colors/market-presentation-colors.service';
import { DecoratedLinkComponent } from '@lib/ui/decorated-link/decorated-link';
import { TranslocoPipe } from '@ngneat/transloco';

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

  private readonly marketPresentationColors = inject(MarketPresentationColorsService);

  data: InputSignal<Instrument[]> = input<Instrument[]>([] as Instrument[]);
  title: InputSignal<string> = input<string>('');
  titleIcon: InputSignal<string> = input<string>('');
  filterItems: InputSignal<SortField[]> = input<SortField[]>([]);
  isLoading: InputSignal<boolean> = input<boolean>(false);
  cardIndex: InputSignal<number> = input<number>(0);
  routerLink: InputSignal<string> = input.required<string>();

  protected readonly colors = this.marketPresentationColors.colors;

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
