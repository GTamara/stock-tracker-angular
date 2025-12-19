import { SelectionModel } from '@angular/cdk/collections';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input, InputSignal, Signal, ViewChild } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatRippleModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FinancialInstrument, FinancialInstrumentKey } from '../../../core/models/financial-instrument';
import { PriceAnimateDirective } from '../../../lib/directives/price-animate/price-animate';

type DisplayedColumns = FinancialInstrumentKey | 'select' | 'actions';

@Component({
  selector: 'app-market-grid',
  imports: [
    PriceAnimateDirective,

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
    MatCheckboxModule,

    DatePipe,
    DecimalPipe,
  ],
  templateUrl: './market-grid.html',
  styleUrls: [
    './market-grid.scss',
    '../../../lib/directives/price-animate/price-animate.scss',
  ],
})
export class MarketGridComponent {

  items: InputSignal<FinancialInstrument[]> = input.required<FinancialInstrument[]>();
  columns = input.required<Array<keyof FinancialInstrument>>();
  isLoading: InputSignal<boolean> = input<boolean>(false);

  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: Signal<DisplayedColumns[]> = computed(() => {
    const columns = this.columns();
    return ['select', ...columns, 'actions'];
  });

  dataSource = new MatTableDataSource<FinancialInstrument>([]);
  now = new Date();

  selection = new SelectionModel<FinancialInstrument>(true, []);

  itemsQuantity = computed(() => this.items().length);

  avgYield = computed(() => {
    if (!this.columns().includes('yield')) {
      return null;
    }
    const items = this.items();
    const itemsWithYield = items as Array<FinancialInstrument & { yield: number }>;
    return itemsWithYield.reduce((sum, it) => sum + it.yield, 0) / items.length;
  });

  positiveChanges = computed(() =>
    this.items().filter(it => it.change >= 0).length
  );

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  ngOnChanges() {
    this.dataSource.data = this.items();
  }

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

  onRowClick(bond: FinancialInstrument): void {
    console.log('Selected bond:', bond);
    // Здесь можно эмиттить событие
  }

  onBuyClick(bond: FinancialInstrument, event: Event): void {
    event.stopPropagation();
    console.log('Buy bond:', bond);
  }

  onAddToWatchlist(bond: FinancialInstrument, event: Event): void {
    event.stopPropagation();
    console.log('Add to watchlist:', bond);
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  //** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: FinancialInstrument): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row`;
  }

  trackByFn = (index: number, item: FinancialInstrument): string => {
    return item.symbol; // Уникальный идентификатор
  };
}
