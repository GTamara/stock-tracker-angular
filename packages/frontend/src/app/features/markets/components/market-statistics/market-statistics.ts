import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { Instrument } from '../../../../core/models/financial-instrument';

@Component({
  selector: 'app-market-statistics',
  imports: [
    DecimalPipe,

    MatIconModule,
    MatChipsModule,
  ],
  templateUrl: './market-statistics.html',
  styleUrl: './market-statistics.scss',
})
export class MarketStatisticsComponent {

  items = input.required<Instrument[]>();
  columns = input.required<Set<keyof Instrument>>();
  // itemsQuantity = input<number>(0)
  // positiveChanges = input<number>(0)
  // avgYield = input<number>(0)


  positiveChanges = computed(() =>
    this.items().filter(it => it.change >= 0).length
  );


  itemsQuantity = computed(() => this.items().length);

  avgYield = computed(() => {
    if (!this.columns().has('yield')) {
      return null;
    }
    const items = this.items();
    const itemsWithYield = items as Array<Instrument & { yield: number }>;
    return itemsWithYield.reduce((sum, it) => sum + it.yield, 0) / items.length;
  });

  avgPercentChanges = computed(() => {
    if (!this.columns().has('changePercent')) {
      return null;
    }
    const items = this.items();
    const itemsChangePercent = items as Array<Instrument & { changePercent: number }>;
    return itemsChangePercent.reduce((sum, it) => sum + it.changePercent, 0) / items.length;
  });
}
