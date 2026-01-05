import { Component, computed, inject, Signal } from '@angular/core';
import { formatCurrency } from '@angular/common';
import { MetricCardComponent } from '../metric-card/metric-card';
import { Metric } from '../../../../types/types';
import { PortfolioBuilderStoreService } from '../../services/portfolio-builder-store/portfolio-builder-store';

@Component({
  selector: 'app-metrics-grid',
  imports: [
    MetricCardComponent,
  ],
  templateUrl: './metrics-grid.html',
  styleUrl: './metrics-grid.scss',
})
export class MetricsGridComponent {

  private readonly builderStore = inject(PortfolioBuilderStoreService);

  private readonly totalAllocation: Signal<number> = this.builderStore.totalAllocation;
  private readonly totalValue: Signal<number> = this.builderStore.totalValue;
  private readonly hasAllocationError: Signal<boolean> = this.builderStore.hasAllocationError;
  private readonly assetsCount: Signal<number> = this.builderStore.assetsCount;
  private readonly diversificationScore: Signal<number> = this.builderStore.diversificationScore;

  readonly metrics = computed<Metric[]>(() => {
    const diversificationScore: number = this.diversificationScore();
    return [
      {
        label: 'Total Allocation',
        value: `${this.totalAllocation().toFixed(2)}%`,
        icon: 'pie_chart',
        color: 'primary' as const,
        error: this.hasAllocationError(),
        hint: this.hasAllocationError() ? 'Should be exactly 100%' : undefined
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
        icon: 'insights',
        color: this.getDiversificationColor(diversificationScore),
        hint: 'Based on allocation distribution',
        trend: this.getDiversificationTrend(diversificationScore)
      }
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
}
