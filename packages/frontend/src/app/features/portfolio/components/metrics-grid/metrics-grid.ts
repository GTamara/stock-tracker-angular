import { Component, computed, inject, Signal } from '@angular/core';
import { formatCurrency } from '@angular/common';
import { Metric, PortfolioAsset } from '../../types/types';
import { PortfolioBuilderDataService } from '../../children-features/portfolio-builder/services/portfolio-builder-data/portfolio-builder-data';
import { MetricCardComponent } from '../metric-card/metric-card';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoPipe } from '@ngneat/transloco';

@Component({
  selector: 'app-metrics-grid',
  imports: [
    TranslocoPipe,

    MetricCardComponent,
    MatIconModule,
  ],
  templateUrl: './metrics-grid.html',
  styleUrl: './metrics-grid.scss',
})
export class MetricsGridComponent {

  private readonly builderStore = inject(PortfolioBuilderDataService);

  private readonly totalAllocation: Signal<number> = this.builderStore.totalAllocation;
  private readonly totalValue: Signal<number> = this.builderStore.totalValue;
  private readonly hasAllocationError: Signal<boolean> = this.builderStore.hasAllocationError;
  private readonly assetsCount: Signal<number> = this.builderStore.assetsCount;
  private readonly diversificationScore: Signal<number> = this.builderStore.diversificationScore;
  private readonly dailyChange: Signal<{ rubles: number; percent: number }> = this.builderStore.dailyChange;
  private readonly bestPerformer: Signal<Partial<PortfolioAsset> | null> = this.builderStore.bestPerformer;
  // private readonly worstPerformer: Signal<Partial<PortfolioAsset> | null> = this.builderStore.worstPerformer;

  readonly metrics = computed<Metric[]>(() => {
    const diversificationScore: number = this.diversificationScore();
    const dailyPL = this.dailyChange();
    const bestPerformer: Partial<PortfolioAsset> | null = this.bestPerformer();
    return [
      {
        label: 'Daily P&L',
        value: formatCurrency(dailyPL.rubles, 'ru-RU', 'RUB', 'symbol', '1.0-0'),
        icon: 'insights',
        color: this.getTrendColor(dailyPL.rubles),
        change: dailyPL.percent,
        trend: this.getTrend(dailyPL.rubles),
      },
      {
        label: 'Best Performer',
        value: bestPerformer
          ? `${bestPerformer.symbol || ''} • ${(bestPerformer.changePercent ?? 0).toFixed(2)}%`
          : 'No data',
        icon: 'trending_up',
        color: 'success' as const,
        change: bestPerformer?.changePercent,
        trend: bestPerformer?.changePercent && (bestPerformer.changePercent > 0) ? 'up' : 'down',
        hint: bestPerformer
          ? `${bestPerformer.name || bestPerformer.symbol || ''}: ${(bestPerformer.change ?? 0) >= 0 ? '+' : ''}${formatCurrency((bestPerformer.change ?? 0) * (bestPerformer.quantity || 0), 'ru-RU', 'RUB', 'symbol', '1.0-0')} today`
          : undefined,
        badge: bestPerformer?.symbol
      },
      {
        label: 'Estimated Value',
        value: formatCurrency(this.totalValue() ?? 0, 'ru-RU', 'RUB'),
        icon: 'account_balance',
        color: 'secondary' as const,
        hint: 'Based on current prices'
      },
      {
        label: 'Number of Assets',
        value: this.assetsCount() ?? 0,
        icon: 'list_alt',
        color: 'info' as const
      },
      {
        label: 'Diversification',
        value: `${diversificationScore}/10`,
        icon: 'hub',
        color: this.getDiversificationColor(diversificationScore),
        hint: 'Based on allocation distribution',
        trend: this.getDiversificationTrend(diversificationScore)
      },
      {
        label: 'Total Allocation',
        value: `${this.totalAllocation().toFixed(2)}%`,
        icon: 'pie_chart',
        color: 'primary' as const,
        error: this.hasAllocationError(),
        hint: this.hasAllocationError() ? 'Should be exactly 100%' : undefined
      },
    ]
  });

  private getDiversificationColor(score: number): Metric['color'] {
    if (score > 7) return 'success';
    if (score > 4) return 'warning';
    return 'error';
  }

  private getDiversificationTrend(score: number): Metric['trend'] {
    if (score > 7) return 'up';
    if (score > 4) return 'neutral';
    return 'down';
  }

  private getTrendColor(score: number): Metric['color'] {
    if (score > 0) return 'success';
    if (score === 0) return 'warning';
    return 'error';
  }

  private getTrend(score: number): Metric['trend'] {
    console.log('score', score > 0);
    if (score > 0) return 'up';
    if (score === 0) return 'neutral';
    return 'down';
  }

}
