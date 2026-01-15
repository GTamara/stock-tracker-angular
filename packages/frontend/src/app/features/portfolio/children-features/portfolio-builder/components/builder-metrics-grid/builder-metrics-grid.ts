import { Component, computed, inject, Signal } from '@angular/core';
import { PortfolioBuilderDataService } from '../../services/portfolio-builder-data/portfolio-builder-data';
import { MatIconModule } from '@angular/material/icon';
import { MetricCardComponent } from '@shared/components/metric-card/metric-card';
import { Metric } from '@core/models/metrics';

@Component({
  selector: 'app-builder-metrics-grid',
  imports: [
    MetricCardComponent,
    MatIconModule,
  ],
  templateUrl: './builder-metrics-grid.html',
  styleUrl: './builder-metrics-grid.scss',
})
export class BuilderMetricsGridComponent {

  private readonly dataService = inject(PortfolioBuilderDataService);

  private readonly totalAllocation: Signal<number> = this.dataService.totalAllocation;
  private readonly hasAllocationError: Signal<boolean> = this.dataService.hasAllocationError;
  private readonly assetsCount: Signal<number> = this.dataService.assetsCount;
  private readonly diversificationScore: Signal<number> = this.dataService.diversificationScore;

  readonly metrics = computed<Metric[]>(() => {
    const diversificationScore: number = this.diversificationScore();
    return [
      {
        label: 'Number of Assets',
        value: this.assetsCount() ?? 0,
        icon: 'list_alt',
        color: 'info' as const
      },
      {
        label: 'Diversification',
        value: `${diversificationScore} / 10`,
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
    if (score > 0) return 'up';
    if (score === 0) return 'neutral';
    return 'down';
  }

}
