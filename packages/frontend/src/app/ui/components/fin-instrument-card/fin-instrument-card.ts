import { AsyncPipe } from '@angular/common';
import { Component, input, InputSignal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { FinancialInstrument, SortField, SortState } from '../../types/fin-instrument-types';
import { FilterMenuComponent } from '../filter-menu/filter-menu';
import { BehaviorSubject } from 'rxjs';


  const stocks: FinancialInstrument[] = [
    { symbol: 'SBER', name: 'Сбербанк', price: 275.50, change: 2.34, changePercent: 0.86, volume: 4500000 },
    { symbol: 'GAZP', name: 'Газпром', price: 158.20, change: -1.50, changePercent: -0.94, volume: 3200000 },
    { symbol: 'LKOH', name: 'Лукойл', price: 6950.80, change: 45.75, changePercent: 0.66, volume: 890000 },
    { symbol: 'ROSN', name: 'Роснефть', price: 485.30, change: 3.20, changePercent: 0.66, volume: 2100000 },
    { symbol: 'YNDX', name: 'Яндекс', price: 2850.67, change: -15.80, changePercent: -0.55, volume: 760000 },
    { symbol: 'VTBR', name: 'ВТБ', price: 0.0250, change: 0.0005, changePercent: 2.04, volume: 15000000 },
    { symbol: 'TATN', name: 'Татнефть', price: 385.45, change: -2.30, changePercent: -0.59, volume: 1200000 },
    { symbol: 'MGNT', name: 'Магнит', price: 5520.90, change: 25.80, changePercent: 0.47, volume: 450000 },
    { symbol: 'POLY', name: 'Полиметалл', price: 845.15, change: 12.45, changePercent: 1.49, volume: 680000 },
    { symbol: 'MOEX', name: 'Московская Биржа', price: 175.80, change: 0.90, changePercent: 0.51, volume: 950000 }
  ];
@Component({
  selector: 'app-fin-instrument-card',
  imports: [
    AsyncPipe,

    MatCardModule,
    MatIconModule,
    MatMenuModule,

    FilterMenuComponent,
  ],
  templateUrl: './fin-instrument-card.html',
  styleUrl: './fin-instrument-card.scss',
})
export class FinInstrumentCard {

  data: InputSignal<FinancialInstrument[]> = input<FinancialInstrument[]>(stocks);
  sortedDataSubj: BehaviorSubject<FinancialInstrument[]> =
    new BehaviorSubject<FinancialInstrument[]>(this.data());

  fields: SortField[] = [
    { title: 'По инструменту', code: 'symbol' },
    { title: 'По цене', code: 'price' },
    { title: 'По изменению', code: 'change' },
    { title: 'По изменению %', code: 'changePercent' },
    { title: 'По объему', code: 'volume' },
  ];

    // Сортировка данных
  sortData(sort: SortState): void {
    const data = [...this.data()];
    const code = sort.field.code;
    const res = data.sort((a, b) => {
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
    console.log('res', res )
    this.sortedDataSubj.next(res);
  }

  // Форматирование цены
  formatPrice(price: number, symbol?: string): string {
    if (symbol === 'VTBR') {
      return price.toFixed(4) + ' ₽';
    }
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
