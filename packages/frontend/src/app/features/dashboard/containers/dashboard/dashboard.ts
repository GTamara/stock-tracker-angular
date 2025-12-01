import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FinInstrumentCard } from '../../../../ui/components/fin-instrument-card/fin-instrument-card';

interface FinancialInstrument {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  unit?: string; // опционально для валют и сырья
}

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    FinInstrumentCard,
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  stocks: FinancialInstrument[] = [
    { symbol: 'SBER', name: 'Сбербанк', price: 275.50, change: 2.34, changePercent: 0.86 },
    { symbol: 'GAZP', name: 'Газпром', price: 158.20, change: -1.50, changePercent: -0.94 },
    { symbol: 'LKOH', name: 'Лукойл', price: 6950.80, change: 45.75, changePercent: 0.66 },
    { symbol: 'ROSN', name: 'Роснефть', price: 485.30, change: 3.20, changePercent: 0.66 },
    { symbol: 'YNDX', name: 'Яндекс', price: 2850.67, change: -15.80, changePercent: -0.55 },
    { symbol: 'VTBR', name: 'ВТБ', price: 0.0250, change: 0.0005, changePercent: 2.04 },
    { symbol: 'TATN', name: 'Татнефть', price: 385.45, change: -2.30, changePercent: -0.59 },
    { symbol: 'MGNT', name: 'Магнит', price: 5520.90, change: 25.80, changePercent: 0.47 },
    { symbol: 'POLY', name: 'Полиметалл', price: 845.15, change: 12.45, changePercent: 1.49 },
    { symbol: 'MOEX', name: 'Московская Биржа', price: 175.80, change: 0.90, changePercent: 0.51 }
  ];

  currencies: FinancialInstrument[] = [
    { symbol: 'USD/RUB', name: 'Доллар США', price: 89.45, change: 0.23, changePercent: 0.26 },
    { symbol: 'EUR/RUB', name: 'Евро', price: 97.82, change: -0.15, changePercent: -0.15 },
    { symbol: 'CNY/RUB', name: 'Китайский юань', price: 12.45, change: 0.31, changePercent: 0.25 },
    { symbol: 'GBP/RUB', name: 'Фунт стерлингов', price: 113.67, change: 0.08, changePercent: 0.07 }
  ];

  commodities: FinancialInstrument[] = [
    { symbol: 'BRENT', name: 'Нефть Brent', price: 82.45, change: 1.23, changePercent: 1.52, unit: 'баррель' },
    { symbol: 'GOLD', name: 'Золото', price: 1985.60, change: -8.45, changePercent: -0.42, unit: 'тр. унция' },
    { symbol: 'SILVER', name: 'Серебро', price: 23.18, change: 0.34, changePercent: 1.49, unit: 'тр. унция' },
    { symbol: 'NATURALGAS', name: 'Природный газ', price: 2.85, change: -0.12, changePercent: -4.04, unit: 'млн BTU' },
    { symbol: 'COPPER', name: 'Медь', price: 8450.75, change: 125.50, changePercent: 1.51, unit: 'тонна' }
  ];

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

  // Получение единицы измерения для отображения
  getUnit(instrument: FinancialInstrument): string {
    if (instrument.unit) {
      return instrument.unit;
    }
    if (this.currencies.includes(instrument)) {
      return '₽';
    }
    return '₽';
  }
}
