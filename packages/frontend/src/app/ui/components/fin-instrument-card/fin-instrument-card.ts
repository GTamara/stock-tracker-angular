import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

interface FinancialInstrument {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number; // Добавляем объем для сортировки
  unit?: string;
}

type SortField = 'symbol' | 'price' | 'change' | 'changePercent' | 'volume';
type SortDirection = 'asc' | 'desc';

@Component({
  selector: 'app-fin-instrument-card',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './fin-instrument-card.html',
  styleUrl: './fin-instrument-card.scss',
})
export class FinInstrumentCard {
  stocks: FinancialInstrument[] = [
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

  currencies: FinancialInstrument[] = [
    { symbol: 'USDRUB', name: 'Доллар США', price: 89.45, change: 0.23, changePercent: 0.26, volume: 1000000000 },
    { symbol: 'EURRUB', name: 'Евро', price: 97.82, change: -0.15, changePercent: -0.15, volume: 850000000 },
    { symbol: 'CNYRUB', name: 'Китайский юань', price: 12.45, change: 0.31, changePercent: 0.25, volume: 450000000 },
    { symbol: 'GBPRUB', name: 'Фунт стерлингов', price: 113.67, change: 0.08, changePercent: 0.07, volume: 320000000 }
  ];

  commodities: FinancialInstrument[] = [
    { symbol: 'BRENT', name: 'Нефть Brent', price: 82.45, change: 1.23, changePercent: 1.52, volume: 150000, unit: 'баррель' },
    { symbol: 'GOLD', name: 'Золото', price: 1985.60, change: -8.45, changePercent: -0.42, volume: 89000, unit: 'тр. унция' },
    { symbol: 'SILVER', name: 'Серебро', price: 23.18, change: 0.34, changePercent: 1.49, volume: 45000, unit: 'тр. унция' },
    { symbol: 'NATURALGAS', name: 'Природный газ', price: 2.85, change: -0.12, changePercent: -4.04, volume: 78000, unit: 'млн BTU' },
    { symbol: 'COPPER', name: 'Медь', price: 8450.75, change: 125.50, changePercent: 1.51, volume: 25000, unit: 'тонна' }
  ];

  // Состояние сортировки для каждой карточки
  sortState = {
    stocks: { field: 'symbol' as SortField, direction: 'asc' as SortDirection },
    currencies: { field: 'symbol' as SortField, direction: 'asc' as SortDirection },
    commodities: { field: 'symbol' as SortField, direction: 'asc' as SortDirection }
  };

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
    if (this.currencies.includes(instrument)) {
      return '₽';
    }
    return '₽';
  }

  // Сортировка данных
  sortData(data: FinancialInstrument[], category: keyof typeof this.sortState): FinancialInstrument[] {
    const sortConfig = this.sortState[category];

    return [...data].sort((a, b) => {
      let aValue: any = a[sortConfig.field];
      let bValue: any = b[sortConfig.field];

      if (sortConfig.field === 'symbol') {
        aValue = aValue.toUpperCase();
        bValue = bValue.toUpperCase();
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  // Изменение сортировки
  changeSort(category: keyof typeof this.sortState, field: SortField): void {
    if (this.sortState[category].field === field) {
      // Переключение направления, если поле то же
      this.sortState[category].direction =
        this.sortState[category].direction === 'asc' ? 'desc' : 'asc';
    } else {
      // Новое поле, сбрасываем направление
      this.sortState[category].field = field;
      this.sortState[category].direction = 'asc';
    }
  }

  // Получение иконки сортировки
  getSortIcon(category: keyof typeof this.sortState, field: SortField): string {
    if (this.sortState[category].field !== field) {
      return 'unfold_more';
    }
    return this.sortState[category].direction === 'asc' ? 'arrow_upward' : 'arrow_downward';
  }

  // Получение отсортированных данных
  get sortedStocks(): FinancialInstrument[] {
    return this.sortData(this.stocks, 'stocks');
  }

  get sortedCurrencies(): FinancialInstrument[] {
    return this.sortData(this.currencies, 'currencies');
  }

  get sortedCommodities(): FinancialInstrument[] {
    return this.sortData(this.commodities, 'commodities');
  }
}
