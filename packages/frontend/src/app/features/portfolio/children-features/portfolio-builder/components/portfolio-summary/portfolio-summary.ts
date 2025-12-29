import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BehaviorSubject } from 'rxjs';
import { SEGMENT_COLORS } from '../../../../types/segment-colors';
import { MOCK_INSTRUMENTS } from '../../../../types/mock-data';
import { AllocationChartComponent } from '../allocation-chart/allocation-chart';
import { MetricsGridComponent } from '../metrics-grid/metrics-grid';
import { Instrument } from '../../../../../../core/models/financial-instrument';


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

  totalAllocation$ = new BehaviorSubject<number>(0);
  estimatedValue$ = new BehaviorSubject<number>(0);
  assets = new FormArray<FormGroup>([]);
  totalAllocation () {return 10}
  getAssetInfo(index: number): Instrument | null {
    const symbol = this.assets.at(index).get('symbol')?.value;
    return MOCK_INSTRUMENTS.find(instr => instr.symbol === symbol) || null;
  }

  getColor(index: number): string {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }

  getAssetTooltip(index: number): string {
    const asset = this.assets.at(index).value;
    const info = this.getAssetInfo(index);
    return `${asset.symbol}: ${asset.targetPercent}% allocation${info ? ` (${info.name})` : ''}`;
  }
}
