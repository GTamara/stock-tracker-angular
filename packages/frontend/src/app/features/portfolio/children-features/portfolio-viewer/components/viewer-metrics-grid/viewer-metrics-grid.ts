import { Component, computed, inject, Signal } from '@angular/core';
import { formatCurrency } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { PortfoloViewerDataService } from '../../services/portfolio-viewer-data/portfolio-viewer-data';
import { Metric } from '@core/models/metrics';
import { MetricCardComponent } from '@shared/components/metric-card/metric-card';
import { LiveAsset } from '@features/portfolio/types/types';
import { TranslocoService } from '@ngneat/transloco';

@Component({
  selector: 'app-viewer-metrics-grid',
  imports: [
    MetricCardComponent,
    MatIconModule,
  ],
  templateUrl: './viewer-metrics-grid.html',
  styleUrl: './viewer-metrics-grid.scss',
})
export class ViewerMetricsGridComponent {

  private readonly dataService = inject(PortfoloViewerDataService);
  private readonly translocoService = inject(TranslocoService);

  private readonly totalAllocation: Signal<number> = this.dataService.totalAllocation;
  private readonly totalValue: Signal<number> = this.dataService.totalValue;
  private readonly assetsCount: Signal<number> = this.dataService.assetsCount;
  private readonly diversificationScore: Signal<number> = this.dataService.diversificationScore;
  private readonly dailyChange: Signal<{ rubles: number; percent: number }> = this.dataService.dailyChange;
  private readonly bestPerformer: Signal<LiveAsset | null> = this.dataService.bestPerformer;
  protected readonly isConnectionReady = this.dataService.isConnectionReady;
  // private readonly worstPerformer: Signal<Partial<PortfolioAsset> | null> = this.builderStore.worstPerformer;

  readonly metrics = computed<Metric[]>(() => {
    const diversificationScore: number = this.diversificationScore();
    const dailyPL = this.dailyChange();
    const bestPerformer: LiveAsset | null = this.bestPerformer();
    const changePercent = bestPerformer?.instrument.changePercent ?? 0;

    return [
      {
        label: this.translocoService.translate('metrics.DailyP&L'),
        value: formatCurrency(dailyPL.rubles, 'ru-RU', 'RUB', 'symbol', '1.0-0'),
        icon: 'insights',
        color: this.getTrendColor(dailyPL.rubles),
        change: dailyPL.percent,
        trend: this.getTrend(dailyPL.rubles),
      },
      {
        label: this.translocoService.translate('metrics.BestPerformer'),
        value: bestPerformer
          ? `${bestPerformer.instrument.symbol || ''} • ${changePercent.toFixed(2)}%`
          : 'No data',
        icon: 'trending_up',
        color: 'success' as const,
        trend: this.getTrend(changePercent),
        hint: this.getBestPerformerHint(bestPerformer),

        badge: bestPerformer?.instrument
      },
      {
        label: this.translocoService.translate('metrics.EstimatedValue'),
        value: formatCurrency(this.totalValue() ?? 0, 'ru-RU', 'RUB'),
        icon: 'account_balance',
        color: 'secondary' as const,
        hint: this.translocoService.translate('metrics.BasedOnCurrentPrices'),
      },
      {
        label: this.translocoService.translate('metrics.NumberOfAssets'),
        value: this.assetsCount() ?? 0,
        icon: 'list_alt',
        color: 'info' as const
      },
      {
        label: this.translocoService.translate('metrics.Diversification'),
        value: `${diversificationScore} / 10`,
        icon: 'hub',
        color: this.getDiversificationColor(diversificationScore),
        hint: this.translocoService.translate('metrics.BasedOnAllocationDistribution'),
        trend: this.getDiversificationTrend(diversificationScore)
      },
      {
        label: this.translocoService.translate('metrics.TotalAllocation'),
        value: `${this.totalAllocation().toFixed(2)}%`,
        icon: 'donut_large',
        color: 'primary' as const,
      },
    ]
  });

  private getBestPerformerHint (bestPerformer: LiveAsset | null): string {
    if (!bestPerformer) {
      return '';
    }

    const name = bestPerformer.instrument.name;
    const change = (bestPerformer.instrument.change ?? 0) >= 0 ? '+' : '-';
    const currency = formatCurrency((bestPerformer?.instrument.change ?? 0) * (bestPerformer.quantity || 0), 'ru-RU', 'RUB', 'symbol', '1.0-0');

    return `${name}: ${change}${currency} today`;
  }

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
