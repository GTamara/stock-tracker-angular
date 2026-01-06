import { CurrencyPipe, DatePipe, DecimalPipe, formatCurrency, PercentPipe } from '@angular/common';
import { Component, computed, inject, Signal, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SEGMENT_COLORS } from '../../../../../../shared/constants/segment-colors';
import { DonutChartComponent } from '../../../../../../lib/ui/donut-chart/donut-chart';
import { PortfoloViewerDataService } from '../../services/portfolio-viewer-data/portfolio-viewer-data';

interface PortfolioAsset {
  symbol: string;
  quantity: number;
  targetPercent: number;
  purchasePrice?: number;
}

interface Portfolio {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  assets: PortfolioAsset[];
}

@Component({
  selector: 'app-portfolio-viewer',
  imports: [
    DonutChartComponent,

    DatePipe,
    // AsyncPipe,
    DecimalPipe,
    PercentPipe,
    CurrencyPipe,

    MatIconModule,
    MatCardModule,
    MatMenuModule,
    MatChipsModule,
    MatTableModule,
    MatDividerModule,
    MatTooltipModule,
    MatProgressBarModule,
    MatButtonModule,
    MatMenuTrigger,
  ],
  providers: [PortfoloViewerDataService],
  templateUrl: './portfolio-viewer.html',
  styleUrl: './portfolio-viewer.scss',
})
export class PortfolioViewerComponent {

  private readonly dataService = inject(PortfoloViewerDataService);

  protected readonly hasPortfolio: Signal<boolean> = this.dataService.hasPortfolio;
  protected readonly assets: Signal<PortfolioAsset[]> = this.dataService.assets;

  protected readonly donutChartSource = computed(() => {
    const assets = this.assets();

    return assets.map((asset) => ({
      symbol: asset.symbol,
      percent: asset.targetPercent
    }));
  });

  // Моковые данные для отображения
  portfolio = signal<Portfolio>({
    id: '1',
    name: 'Growth Portfolio',
    description: 'Long-term investment strategy focused on technology and innovation',
    createdAt: new Date('2024-01-15'),
    assets: [
      { symbol: 'GAZP', quantity: 150, targetPercent: 25, purchasePrice: 175.5 },
      { symbol: 'SBER', quantity: 80, targetPercent: 20, purchasePrice: 270.0 },
      { symbol: 'BTC', quantity: 0.2, targetPercent: 30, purchasePrice: 4200000 },
      { symbol: 'GOLD', quantity: 15, targetPercent: 15, purchasePrice: 6300 },
      { symbol: 'SU26238', quantity: 100, targetPercent: 10 }
    ]
  });

  // Вычисляемые значения
  totalValue = computed(() => {
    const prices: Record<string, number> = {
      'GAZP': 180.5, 'SBER': 275.3, 'BTC': 4500000, 'GOLD': 6500, 'SU26238': 1005.2
    };

    return this.portfolio().assets.reduce((total, asset) => {
      const price = prices[asset.symbol] || 0;
      return total + (asset.quantity * price);
    }, 0);
  });

  dailyChange = computed(() => {
    // Моковые изменения
    const changes: Record<string, number> = {
      'GAZP': 0.023, 'SBER': 0.015, 'BTC': 0.045, 'GOLD': 0.008, 'SU26238': 0.001
    };

    const total = this.portfolio().assets.reduce((sum, asset) => {
      return sum + (asset.targetPercent / 100 * (changes[asset.symbol] || 0.01));
    }, 0);

    return total / 100; // Преобразуем в проценты
  });

  topHoldings = computed(() => {
    return [...this.portfolio().assets]
      .sort((a, b) => b.targetPercent - a.targetPercent)
      .slice(0, 3);
  });

  riskLevel = computed(() => {
    // Простая логика: чем больше крипты и акций, тем выше риск
    const riskyAssets = this.portfolio().assets.filter(a =>
      ['BTC', 'ETH'].includes(a.symbol) || a.targetPercent > 30
    ).length;

    return Math.min(100, riskyAssets * 25);
  });

  metrics = computed(() => {
    const dailyPL = this.totalValue() * this.dailyChange();

    return [
      {
        icon: 'account_balance',
        label: 'Total Value',
        value: formatCurrency(this.totalValue(), 'ru-RU', 'RUB', 'symbol', '1.0-0'),
        color: 'primary-color',
        change: this.dailyChange()
      },
      {
        icon: 'pie_chart',
        label: 'Allocation',
        value: this.totalAllocation() + '%',
        color: 'secondary-color'
      },
      {
        icon: 'diversity',
        label: 'Diversification',
        value: this.diversificationScore() + '/10',
        color: '--mat-sys-surface-variant'
      },
      {
        icon: 'trending_up',
        label: 'Daily P&L',
        value: formatCurrency(dailyPL, 'ru-RU', 'RUB', 'symbol', '1.0-0'),
        color: this.dailyChange() >= 0 ? 'positive' : 'negative',
        change: this.dailyChange()
      }
    ];
  });

  diversificationScore() { return 0 }

  // UI состояния
  selectedAsset = signal<string | null>(null);
  performanceClass = computed(() => this.dailyChange() >= 0 ? 'positive-chip' : 'negative-chip');
  performanceIcon = computed(() => this.dailyChange() >= 0 ? 'trending_up' : 'trending_down');
  performanceText = computed(() => this.dailyChange() >= 0 ? 'Up today' : 'Down today');

  // Для таблицы
  displayedColumns = ['symbol', 'allocation', 'quantity', 'value', 'performance', 'actions'];
  SEGMENT_COLOTS = SEGMENT_COLORS;

  // Заглушки для методов
  ngOnInit(): void {
    console.log('Portfolio Viewer initialized');
  }

  // Методы для шаблона
  getAssetName(symbol: string): string {
    const names: Record<string, string> = {
      'GAZP': 'Gazprom', 'SBER': 'Sberbank', 'BTC': 'Bitcoin',
      'GOLD': 'Gold', 'SU26238': 'OFZ 26238'
    };
    return names[symbol] || symbol;
  }

  getAssetCategory(symbol: string): string {
    const categories: Record<string, string> = {
      'GAZP': 'stock', 'SBER': 'stock', 'BTC': 'crypto',
      'GOLD': 'commodity', 'SU26238': 'bond'
    };
    return categories[symbol] || 'other';
  }

  calculateAssetValue(asset: PortfolioAsset): number {
    const prices: Record<string, number> = {
      'GAZP': 180.5, 'SBER': 275.3, 'BTC': 4500000,
      'GOLD': 6500, 'SU26238': 1005.2
    };
    return (prices[asset.symbol] || 0) * asset.quantity;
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

  getPerformanceColor(asset: PortfolioAsset): 'primary' | 'warn' {
    return this.getPerformanceValue(asset) >= 0 ? 'primary' : 'warn';
  }

  getAllocationColor(percent: number): string {
    if (percent > 30) return 'var(--mat-sys-error)';
    if (percent > 20) return 'var(--mat-sys-warning)';
    return 'var(--mat-sys-primary)';
  }

  // Обработчики действий
  onEdit(): void {
    console.log('Edit portfolio:', this.portfolio().id);
    // В реальности: this.router.navigate(['/portfolio', this.portfolio().id, 'edit']);
  }

  onDuplicate(): void {
    console.log('Duplicate portfolio');
  }

  onDelete(): void {
    if (confirm(`Delete portfolio "${this.portfolio().name}"?`)) {
      console.log('Delete portfolio');
    }
  }

  selectAsset(symbol: string): void {
    this.selectedAsset.set(symbol === this.selectedAsset() ? null : symbol);
  }

  viewAssetDetails(symbol: string): void {
    console.log('View asset details:', symbol);
  }

  removeAsset(asset: PortfolioAsset): void {
    console.log('Remove asset:', asset.symbol);
  }

  exportToCsv(): void {
    console.log('Export to CSV');
  }

  sharePortfolio(): void {
    console.log('Share portfolio');
  }

  rebalancePortfolio(): void {
    console.log('Rebalance portfolio');
  }

  getPerformanceClass(): string {
    return this.dailyChange() >= 0 ? 'positive-chip' : 'negative-chip';
  }

  totalAllocation = computed(() => {
    return this.portfolio().assets.reduce((sum, asset) => sum + asset.targetPercent, 0);
  });
}
