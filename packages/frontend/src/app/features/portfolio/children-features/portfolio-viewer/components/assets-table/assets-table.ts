import { Component, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioAsset } from '../../../../types/types';
import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-assets-table',
  imports: [
    CurrencyPipe,
    PercentPipe,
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

  getAssetCategory(symbol: string): string {
    const categories: Record<string, string> = {
      'GAZP': 'stock', 'SBER': 'stock', 'BTC': 'crypto',
      'GOLD': 'commodity', 'SU26238': 'bond'
    };
    return categories[symbol] || 'other';
  }

  // Методы для шаблона
  getAssetName(symbol: string): string {
    const names: Record<string, string> = {
      'GAZP': 'Gazprom', 'SBER': 'Sberbank', 'BTC': 'Bitcoin',
      'GOLD': 'Gold', 'SU26238': 'OFZ 26238'
    };
    return names[symbol] || symbol;
  }

  getAllocationColor(percent: number): string {
    if (percent > 30) return 'var(--mat-sys-error)';
    if (percent > 20) return 'var(--mat-sys-warning)';
    return 'var(--mat-sys-primary)';
  }

  calculateAssetValue(asset: PortfolioAsset): number {
    const prices: Record<string, number> = {
      'GAZP': 180.5, 'SBER': 275.3, 'BTC': 4500000,
      'GOLD': 6500, 'SU26238': 1005.2
    };
    return (prices[asset.symbol] || 0) * asset.quantity;
  }

  getPerformanceColor(asset: PortfolioAsset): 'primary' | 'warn' {
    return this.getPerformanceValue(asset) >= 0 ? 'primary' : 'warn';
  }

  getPerformanceValue(asset: PortfolioAsset): number {
    const changes: Record<string, number> = {
      'GAZP': 0.023, 'SBER': 0.015, 'BTC': 0.045,
      'GOLD': 0.008, 'SU26238': 0.001
    };
    return changes[asset.symbol] || 0.01;
  }

  getPerformanceIcon(asset: PortfolioAsset): string {
    return this.getPerformanceValue(asset) >= 0 ? 'trending_up' : 'trending_down';
  }

  viewAssetDetails(symbol: string): void {
    console.log('View asset details:', symbol);
  }

  removeAsset(asset: PortfolioAsset): void {
    console.log('Remove asset:', asset.symbol);
  }

  selectAsset(symbol: string): void {
    this.selectedAsset.set(symbol === this.selectedAsset() ? null : symbol);
  }

  onEdit(): void {
    console.log('Edit portfolio');
  }
}
