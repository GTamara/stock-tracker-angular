import { Component, computed, inject, Signal } from '@angular/core';
import { MetricsStoreService } from '../../services/metrics-store/metrics-store';
import { formatCurrency, JsonPipe } from '@angular/common';
import { MetricCardComponent } from '../metric-card/metric-card';
import { Metric, PortfolioAsset } from '../../../../types/types';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, tap } from 'rxjs';

@Component({
  selector: 'app-metrics-grid',
  imports: [
    MetricCardComponent,

    JsonPipe,
  ],
  templateUrl: './metrics-grid.html',
  styleUrl: './metrics-grid.scss',
})
export class MetricsGridComponent {

  private readonly metricsStore = inject(MetricsStoreService);

  private readonly metricsSelector: Observable<PortfolioAsset[] | undefined>
    = this.metricsStore.metricsSelector.pipe(tap(assets => console.log(assets)));

  private readonly totalAllocationSignal: Signal<number> = toSignal(
    this.metricsStore.totalAllocationSelector,
    { initialValue: 0 },
  );
  private readonly totalValueSignal: Signal<number> = toSignal(
    this.metricsStore.totalValueSelector,
    { initialValue: 0 },
  );
  private readonly hasAllocationErrorSignal: Signal<boolean> = toSignal(
    this.metricsStore.hasAllocationError,
    { initialValue: false },
  );
  private readonly assetsCountSignal: Signal<number> = toSignal(
    this.metricsStore.assetsCount,
    { initialValue: 0 },
  );
  private readonly diversificationScoreSignal: Signal<number> = toSignal(
    this.metricsStore.diversificationScore,
    { initialValue: 0 },
  );

  ngAfterViewInit(): void {console.log(this.assetsCountSignal())}

  readonly metrics = computed<Metric[]>(() => [
    {
      label: 'Total Allocation',
      value: `${(this.totalAllocationSignal() ?? 0).toFixed(2)}%`,
      icon: 'pie_chart',
      color: 'primary' as const,
      error: this.hasAllocationErrorSignal(),
      hint: this.hasAllocationErrorSignal() ? 'Should be exactly 100%' : undefined
    },
    {
      label: 'Estimated Value',
      value: formatCurrency(this.totalValueSignal() ?? 0, 'ru-RU', 'RUB'),
      icon: 'account_balance',
      color: 'secondary' as const,
      hint: 'Based on current prices'
    },
    {
      label: 'Number of Assets',
      value: this.assetsCountSignal() ?? 0,
      icon: 'list_alt',
      color: 'info' as const
    },
    {
      label: 'Diversification',
      value: `${this.diversificationScoreSignal()}/10`,
      icon: 'insights',
      color: this.getDiversificationColor(this.diversificationScoreSignal() ?? 0),
      hint: 'Based on allocation distribution',
      trend: this.getDiversificationTrend(this.diversificationScoreSignal() ?? 0)
    }
  ]);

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
