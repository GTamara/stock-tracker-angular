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
import { TranslocoPipe } from '@ngneat/transloco';
import { BuilderMetricsGridComponent } from '../builder-metrics-grid/builder-metrics-grid';
import { MatDividerModule } from '@angular/material/divider';


@Component({
  selector: 'app-portfolio-summary',
  imports: [
    AllocationChartComponent,
    BuilderMetricsGridComponent,

    CommonModule,
    ReactiveFormsModule,
    TranslocoPipe,

    MatCardModule,
    MatIconModule,
    MatTooltipModule,
    MatChipsModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatInputModule,
    MatDividerModule,
  ],
  templateUrl: './portfolio-summary.html',
  styleUrl: './portfolio-summary.scss',
})
export class PortfolioSummaryComponent {

}
