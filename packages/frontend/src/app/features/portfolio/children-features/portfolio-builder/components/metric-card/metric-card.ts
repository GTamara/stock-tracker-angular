import { Component, input } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { Metric } from '../../../../types/types';

@Component({
  selector: 'app-metric-card',
  imports: [
    MatIconModule,
    MatCardModule,
  ],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.scss',
})
export class MetricCardComponent {

  readonly metric = input.required<Metric>();
}
