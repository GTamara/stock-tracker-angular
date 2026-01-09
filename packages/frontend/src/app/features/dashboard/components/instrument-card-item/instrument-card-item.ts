import { Component, computed, input } from '@angular/core';
import { Instrument } from '../../../../core/models/financial-instrument';
import { PriceAnimateDirective } from '../../../../lib/directives/price-animate/price-animate';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-instrument-card-item',
  imports: [
    PriceAnimateDirective,

    MatIconModule,
    MatTooltipModule,
  ],
  templateUrl: './instrument-card-item.html',
  styleUrls: [
    './instrument-card-item.scss',
    '../../../../lib/directives/price-animate/price-animate.scss',
  ]
})
export class InstrumentCardItemComponent {

  item = input.required<Instrument>();

  protected readonly computedItemData = computed(() => {
    const item = this.item();
    return {
      price: this.formatPrice(item.price),
      unit: this.getUnit(),
      change: this.formatPrice(item.change),
      changePercent: this.formatPrice(item.changePercent || 0),
    };
  });

  // Форматирование цены
  formatPrice(price: number): string {
    if (price < 10 && price > -10 && price !== 0) {
      return price.toFixed(4);
    }
    return price.toFixed(2);
  }

  // Получение единицы измерения
  getUnit(): string {
    return '₽';
  }
}
