import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AllocationChartComponent } from '../allocation-chart/allocation-chart';
import { MetricsGridComponent } from '../metrics-grid/metrics-grid';


@Component({
  selector: 'app-portfolio-summary',
  imports: [
    AllocationChartComponent,
    MetricsGridComponent,

    CommonModule,
    ReactiveFormsModule,

    MatCardModule,
    MatIconModule,
    MatTooltipModule,
    MatChipsModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatInputModule,
  ],
  templateUrl: './portfolio-summary.html',
  styleUrl: './portfolio-summary.scss',
})
export class PortfolioSummaryComponent {

  readonly assetsLength = 3;

  // getAssetInfo(index: number): Instrument | null {
  //   const symbol = this.assets.at(index).get('symbol')?.value;
  //   return MOCK_INSTRUMENTS.find(instr => instr.symbol === symbol) || null;
  // }

  // getColor(index: number): string {
  //   return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  // }

  // getAssetTooltip(index: number): string {
  //   const asset = this.assets.at(index).value;
  //   const info = this.getAssetInfo(index);
  //   return `${asset.symbol}: ${asset.targetPercent}% allocation${info ? ` (${info.name})` : ''}`;
  // }
}
