import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, computed, effect, inject, input, InputSignal, output, OutputEmitterRef, signal, Signal, ViewChild } from '@angular/core';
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
import { GridConfig } from './data-grid-config';
import { switchMap } from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { PriceAnimateDirective } from '../../../../../lib/directives/price-animate/price-animate';
import { EFinancialInstrumentCategories, FinancialInstrumentKey, Instrument } from '../../../../../core/models/financial-instrument';
import { FavoritesStoreService } from '../../services/favorites-store/favorites-store';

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
  ],
  providers: [
    FavoritesStoreService,
  ],
  templateUrl: './market-grid.html',
  styleUrls: [
    './market-grid.scss',
    '../../../../../lib/directives/price-animate/price-animate.scss',
  ],
})
export class MarketGridComponent implements AfterViewInit {

  favoritesStoreService = inject(FavoritesStoreService);

  items: InputSignal<Instrument[]> = input.required<Instrument[]>();
  isLoading: InputSignal<boolean> = input<boolean>(false);
  lastUpdatedTimestamp: InputSignal<number> = input(new Date().getTime());
  category: InputSignal<EFinancialInstrumentCategories> = input.required<EFinancialInstrumentCategories>();
  hasFavoritesToggler: InputSignal<boolean> = input<boolean>(false);
  hasDeleteAction: InputSignal<boolean> = input<boolean>(false);

  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: Signal<DisplayedColumns[]> = computed(() => {
    const columns: DisplayedColumns[] = [];

    if (this.hasFavoritesToggler()) {
      columns.push('select');
    }
    return columns.concat([
      ...GridConfig.getColumnsSetByCategory(this.category()),
      'actions'
    ]);
  });

  dataSource = new MatTableDataSource<Instrument>([]);

  readonly selectedRows = signal<Set<string>>(new Set());

  private favoriteSymbols = toSignal<string[]>(
    toObservable(this.category).pipe(
      switchMap(category => this.favoritesStoreService.getFavoritesByCategory(category)),
    ),
  );

  constructor() {

    effect(() => {
      this.selectedRows.set(
        new Set( this.favoriteSymbols() )
      );
    });
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  ngOnChanges() {
    this.dataSource.data = this.items();
  }

  onDeleteClick(item: Instrument, event: Event): void {
    event.stopPropagation();
    this.favoritesStoreService.removeSymbolFromFavorite({
      category: this.category(),
      symbol: item.symbol,
    });
  }

  onRowClick(item: Instrument): void {
    // console.log('Selected item:', item);
  }

  onBuyClick(item: Instrument, event: Event): void {
    event.stopPropagation();
    console.log('Buy item:', item);
  }

  isAllSelected = computed(() => {
    return this.selectedRows().size === this.items().length;
  });

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selectedRows.set(new Set());
      this.favoritesStoreService.removeCategoryFromFavorites(this.category());
    } else {
      this.selectedRows.set(new Set(this.items().map(item => item.symbol)));
      this.favoritesStoreService.addCategoryToFavorites(this.category());
    }
    console.log('toggleAllRows .selectedRows', this.selectedRows());
  }

  toggleRowSelection(event: Event, row: Instrument) {
    event.stopPropagation();

    this.selectedRows.update(current => {
      if (current.has(row.symbol)) {
        current.delete(row.symbol);
        this.favoritesStoreService.removeSymbolFromFavorite({
          category: this.category(),
          symbol: row.symbol,
        });
      } else {
        current.add(row.symbol);
        this.favoritesStoreService.addSymbolToFavorite({
          category: this.category(),
          symbol: row.symbol,
        });
      }
      return current;
    })
  }

  isRowSelected = (row: Instrument) => {
    return this.selectedRows().has(row.symbol);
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

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  trackByFn = (index: number, item: Instrument): string => {
    return item.symbol; // Уникальный идентификатор
  };

}
