import { Component, computed, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioAsset } from '../../../../types/types';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-assets-table',
  imports: [
    CurrencyPipe,
    DecimalPipe,

    MatIconModule,
    MatChipsModule,
    MatMenuModule,
    MatTableModule,
    MatButtonModule,
  ],
  templateUrl: './assets-table.html',
  styleUrl: './assets-table.scss',
})
export class AssetsTableComponent {

  assets = input<PortfolioAsset[] | undefined>([]);

  selectedAsset = signal<string | null>(null);
  displayedColumns = ['symbol', 'allocation', 'quantity', 'value', 'performance', 'actions']

  protected readonly computedDataSource = computed(() => {
    const source: PortfolioAsset[] = this.assets() || [];

    return source.map(asset => ({
        ...asset,
        allocationColor: this.getAllocationColor(asset.targetPercent),
        currentValue: this.calculateAssetValue(asset),
        performanceIcon: this.getPerformanceIcon(asset),
      })
    );
  });

  getAllocationColor(percent: number): string {
    if (percent >= 30) return 'var(--mat-sys-error)';
    if (percent > 20) return 'var(--mat-sys-warning)';
    return 'var(--mat-sys-primary)';
  }

  calculateAssetValue(asset: PortfolioAsset): number {
    return asset.instrument?.price * asset.quantity;
  }

  getPerformanceIcon(asset: PortfolioAsset): string {
    return asset.instrument?.change >= 0 || (asset.instrument?.changePercent ?? 0) >= 0
      ? 'trending_up'
      : 'trending_down';
  }

  trackByFn = (index: number, item: PortfolioAsset): string => {
    return item.instrument?.symbol;
  };

  viewAssetDetails(symbol: string): void {
    console.log('View asset details:', symbol);
  }

  removeAsset(asset: PortfolioAsset): void {
    console.log('Remove asset:', asset.instrument);
  }

  selectAsset(symbol: string): void {
    this.selectedAsset.set(symbol === this.selectedAsset() ? null : symbol);
  }

  onEdit(): void {
    console.log('Edit portfolio');
  }
}
