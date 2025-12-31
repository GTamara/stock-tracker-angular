import { Component, inject, input } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { ChartAsset } from '../../../../types/types';
import { SEGMENT_COLORS } from '../../../../types/segment-colors';
import { MetricsStoreService } from '../../services/metrics-store/metrics-store';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-allocation-chart',
  imports: [
    DecimalPipe,
    AsyncPipe,

    MatTooltipModule,
  ],
  templateUrl: './allocation-chart.html',
  styleUrl: './allocation-chart.scss',
})
export class AllocationChartComponent {

  private readonly metricsStore = inject(MetricsStoreService);

  readonly showLegend = input<boolean>(true);

  readonly assetsSelector = this.metricsStore.metricsSelector;

  readonly assetsSignal = toSignal(this.assetsSelector);

  readonly totalAllocationSelector = this.metricsStore.totalAllocationSelector;

  protected getSegmentColor(index: number): string {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }

  protected getSegmentTooltip(asset: ChartAsset): string {
    return `${asset.symbol}: ${asset.targetPercent}% allocation`;
  }
}
