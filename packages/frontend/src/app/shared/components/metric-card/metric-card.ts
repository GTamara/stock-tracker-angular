import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { PercentPipe } from '@angular/common';
import { Metric } from '@core/models/metrics';

@Component({
  selector: 'app-metric-card',
  imports: [
    PercentPipe,

    MatIconModule,
    MatCardModule,
  ],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.scss',
})
export class MetricCardComponent {

  readonly metric = input.required<Metric>();
}
