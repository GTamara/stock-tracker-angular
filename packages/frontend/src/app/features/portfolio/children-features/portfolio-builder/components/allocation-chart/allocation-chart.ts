import { Component, inject, input, Signal } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { PortfolioAsset } from '../../../../types/types';
import { SEGMENT_COLORS } from '../../../../../../shared/constants/segment-colors';
import { PortfolioBuilderStoreService } from '../../services/portfolio-builder-store/portfolio-builder-store';
import { TranslocoPipe } from '@ngneat/transloco';

@Component({
  selector: 'app-allocation-chart',
  imports: [
    DecimalPipe,
    TranslocoPipe,

    MatTooltipModule,
  ],
  templateUrl: './allocation-chart.html',
  styleUrl: './allocation-chart.scss',
})
export class AllocationChartComponent {

  private readonly builderStore = inject(PortfolioBuilderStoreService);

  readonly showLegend = input<boolean>(true);

  readonly assetsSignal: Signal<Partial<PortfolioAsset>[]> = this.builderStore.assets;
  readonly totalAllocation = this.builderStore.totalAllocation;

  protected getSegmentColor(index: number): string {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }

  protected getSegmentTooltip(asset: Partial<PortfolioAsset>): string {
    return `${asset.symbol}: ${asset.targetPercent}% allocation`;
  }
}
