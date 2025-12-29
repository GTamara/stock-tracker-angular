import { Component, input } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DecimalPipe } from '@angular/common';
import { ChartAsset } from '../../../../types/types';
import { SEGMENT_COLORS } from '../../../../types/segment-colors';

@Component({
  selector: 'app-allocation-chart',
  imports: [
    DecimalPipe,

    MatTooltipModule,
  ],
  templateUrl: './allocation-chart.html',
  styleUrl: './allocation-chart.scss',
})
export class AllocationChartComponent {

  readonly assets = input.required<ChartAsset[]>();
  readonly showLegend = input(true);

  protected getSegmentColor(index: number): string {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }

  protected getSegmentTooltip(asset: ChartAsset): string {
    return `${asset.symbol}: ${asset.targetPercent}% allocation`;
  }
}
