import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input, InputSignal, ViewChild } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatRippleModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatColumnDef, MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

export interface Bond {
  symbol: string;
  name: string;
  price: number;
  change: number;
  yield: number;
  maturity: string;
}

@Component({
  selector: 'app-fin-instruments-grid',
  imports: [
    MatTableModule,
    MatSortModule,
    MatCardModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatChipsModule,
    MatBadgeModule,
    MatRippleModule,
    MatFormFieldModule,
    MatInputModule,

    DatePipe,
    DecimalPipe
  ],
  templateUrl: './fin-instruments-grid.html',
  styleUrl: './fin-instruments-grid.scss',
})
export class FinInstrumentsGrid {


  bonds: InputSignal<Bond[]> = input<Bond[]>([]);
  isLoading: InputSignal<boolean> = input<boolean>(false);
  title: InputSignal<string> = input<string>('Облигации');

  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns = ['symbol', 'name', 'yield', 'maturity', 'price', 'change', 'actions'];
  dataSource = new MatTableDataSource<Bond>([]);
  now = new Date();

  // Вычисляемые сигналы для статистики
  totalBonds = computed(() => this.bonds().length);
  avgYield = computed(() => {
    const bonds = this.bonds();
    if (bonds.length === 0) return 0;
    return bonds.reduce((sum, bond) => sum + bond.yield, 0) / bonds.length;
  });
  positiveChanges = computed(() =>
    this.bonds().filter(bond => bond.change >= 0).length
  );

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  // Автоматическое обновление данных при изменении входного сигнала
  ngOnChanges() {
    this.dataSource.data = this.bonds();
  }

  // Методы форматирования
  getChangeIcon(change: number): string {
    return change >= 0 ? 'trending_up' : 'trending_down';
  }

  getChangeColor(change: number): string {
    return change >= 0 ? 'var(--stock-up)' : 'var(--stock-down)';
  }

  getYieldColor(yieldValue: number): string {
    if (yieldValue >= 9) return 'var(--mat-sys-tertiary)';
    if (yieldValue >= 8.5) return 'var(--mat-sys-primary)';
    return 'var(--mat-sys-on-surface-variant)';
  }

  getMaturityStatus(maturity: string): { icon: string; color: string; tooltip: string } {
    const date = new Date(maturity.split('.').reverse().join('-'));
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 365) return {
      icon: 'warning',
      color: 'var(--mat-sys-error)',
      tooltip: 'Погашение менее чем через год'
    };
    if (diffDays < 365 * 3) return {
      icon: 'schedule',
      color: 'var(--mat-sys-warning)',
      tooltip: 'Средний срок до погашения'
    };
    return {
      icon: 'calendar_today',
      color: 'var(--mat-sys-success)',
      tooltip: 'Длительный срок до погашения'
    };
  }

  formatPrice(price: number): string {
    return price.toFixed(2);
  }

  formatChange(change: number): string {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}`;
  }

  formatYield(yieldValue: number): string {
    return `${yieldValue.toFixed(2)}%`;
  }

  onRowClick(bond: Bond): void {
    console.log('Selected bond:', bond);
    // Здесь можно эмиттить событие
  }

  onBuyClick(bond: Bond, event: Event): void {
    event.stopPropagation();
    console.log('Buy bond:', bond);
  }

  onAddToWatchlist(bond: Bond, event: Event): void {
    event.stopPropagation();
    console.log('Add to watchlist:', bond);
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
