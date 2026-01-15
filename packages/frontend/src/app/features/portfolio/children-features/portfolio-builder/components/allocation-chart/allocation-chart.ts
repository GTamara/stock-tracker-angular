import { Component, inject, input, Signal } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DecimalPipe } from '@angular/common';
import { PortfolioAsset } from '../../../../types/types';
import { PortfolioBuilderDataService } from '../../services/portfolio-builder-data/portfolio-builder-data';
import { TranslocoPipe } from '@ngneat/transloco';
import { SEGMENT_COLORS } from '@shared/constants/segment-colors';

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

  private readonly builderStore = inject(PortfolioBuilderDataService);

  readonly showLegend = input<boolean>(true);

  readonly assetsSignal: Signal<Partial<PortfolioAsset>[]> = this.builderStore.formAssets;
  readonly totalAllocation = this.builderStore.totalAllocation;

  protected getSegmentColor(index: number): string {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }

  protected getSegmentTooltip(asset: Partial<PortfolioAsset>): string {
    return `${asset.instrument?.symbol} • ${asset.instrument?.name} : ${asset.targetPercent}%`;
  }
}
