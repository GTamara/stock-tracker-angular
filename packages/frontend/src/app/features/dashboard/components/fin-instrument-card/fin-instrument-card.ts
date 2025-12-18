import { AsyncPipe } from '@angular/common';
import { Component, input, InputSignal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { SortField, SortState } from '../../types/fin-instrument-types';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { FinancialInstrument } from '../../../../core/models/financial-instrument';
import { toObservable } from '@angular/core/rxjs-interop';
import { PriceAnimateDirective } from '../../../../lib/directives/price-animate/price-animate';
import { SpinnerComponent } from '../../../../lib/ui/spinner/spinner';
import { FilterMenuComponent } from '../../../../lib/ui/filter-menu/filter-menu';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-fin-instrument-card',
  imports: [
    AsyncPipe,
    RouterLink,
    RouterModule,

    MatCardModule,
    MatIconModule,
    MatMenuModule,

    FilterMenuComponent,
    PriceAnimateDirective,
    SpinnerComponent,
],
  templateUrl: './fin-instrument-card.html',
  styleUrls: [
    './fin-instrument-card.scss',
    '../../../../lib/directives/price-animate/price-animate.scss',
  ],
})
export class FinInstrumentCard {

  data: InputSignal<FinancialInstrument[]> = input<FinancialInstrument[]>([] as FinancialInstrument[]);
  title: InputSignal<string> = input<string>('');
  titleIcon: InputSignal<string> = input<string>('');
  filterItems: InputSignal<SortField[]> = input<SortField[]>([]);
  isLoading: InputSignal<boolean> = input<boolean>(false);
  cardIndex: InputSignal<number> = input<number>(0);
  routerLink: InputSignal<string> = input.required<string>();

  sortStateSubj = new BehaviorSubject<SortState>({
    field: {
      title: 'По инструменту',
      code: 'symbol',
    },
    direction: 'asc',
  });

  sortedData$: Observable<FinancialInstrument[]> = combineLatest([
    toObservable(this.data),
    this.sortStateSubj,
  ]).pipe(
    map(([data, sortState]) => this.sortData(sortState)),
  );

  onSortChange(sort: SortState) {
    this.sortStateSubj.next(sort);
  }

  // Сортировка данных
  sortData(sort: SortState): FinancialInstrument[] {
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

  // Форматирование цены
  formatPrice(price: number, symbol?: string): string {
    if (price < 10 && price > -10 && price !== 0) {
      return price.toFixed(4);
    }
    return price.toFixed(2);
  }

  // Получение единицы измерения
  getUnit(instrument: FinancialInstrument): string {
    if (instrument.unit) {
      return instrument.unit;
    }

    return '₽';
  }

}
