import { Component, computed, inject, Signal } from '@angular/core';
import { formatCurrency } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoPipe } from '@ngneat/transloco';
import { PortfoloViewerDataService } from '../../services/portfolio-viewer-data/portfolio-viewer-data';
import { PortfolioAsset } from '../../../../types/types';
import { Metric } from '@core/models/metrics';
import { MetricCardComponent } from '@shared/components/metric-card/metric-card';

@Component({
  selector: 'app-viewer-metrics-grid',
  imports: [
    TranslocoPipe,

    MetricCardComponent,
    MatIconModule,
  ],
  templateUrl: './viewer-metrics-grid.html',
  styleUrl: './viewer-metrics-grid.scss',
})
export class ViewerMetricsGridComponent {

  private readonly dataService = inject(PortfoloViewerDataService);

  private readonly totalAllocation: Signal<number> = this.dataService.totalAllocation;
  private readonly totalValue: Signal<number> = this.dataService.totalValue;
  private readonly assetsCount: Signal<number> = this.dataService.assetsCount;
  private readonly diversificationScore: Signal<number> = this.dataService.diversificationScore;
  private readonly dailyChange: Signal<{ rubles: number; percent: number }> = this.dataService.dailyChange;
  private readonly bestPerformer: Signal<PortfolioAsset | null> = this.dataService.bestPerformer;
  protected readonly isConnectionReady = this.dataService.isConnectionReady;
  // private readonly worstPerformer: Signal<Partial<PortfolioAsset> | null> = this.builderStore.worstPerformer;

  readonly metrics = computed<Metric[]>(() => {
    const diversificationScore: number = this.diversificationScore();
    const dailyPL = this.dailyChange();
    const bestPerformer: PortfolioAsset | null = this.bestPerformer();
    const changePercent = bestPerformer?.instrument.changePercent ?? 0;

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
          ? `${bestPerformer.instrument.symbol || ''} • ${changePercent.toFixed(2)}%`
          : 'No data',
        icon: 'trending_up',
        color: 'success' as const,
        trend: changePercent && (changePercent ?? 0 > 0)
          ? 'up'
          : 'down',
        hint: bestPerformer
          ? `${bestPerformer.name || bestPerformer.instrument || ''}: ${(bestPerformer.change ?? 0) >= 0 ? '+' : ''}${formatCurrency((bestPerformer.change ?? 0) * (bestPerformer.quantity || 0), 'ru-RU', 'RUB', 'symbol', '1.0-0')} today`
          : undefined,
        badge: bestPerformer?.instrument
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
