import { Directive, ElementRef, effect, input } from '@angular/core';

@Directive({
  selector: '[appPriceAnimate]',
  standalone: true
})
export class PriceAnimateDirective {
  // Используем signal input вместо обычного @Input
  currentValue = input<number>(0, {
    alias: 'appPriceAnimate'
  });

  private previousValue: number | null = null;

  constructor(private el: ElementRef) {
    // Следим за изменениями сигнала
    effect(() => {
      const value = this.currentValue();

      if (this.previousValue !== null && this.previousValue !== value) {
        this.triggerAnimation(this.previousValue < value);
      }

      this.previousValue = value;
    });
  }

  private triggerAnimation(isUp: boolean): void {
    const element = this.el.nativeElement;
    const direction = isUp ? 'up' : 'down';
    element.classList.remove('price-updated', 'up', 'down');

    requestAnimationFrame(() => {
      element.classList.add('price-updated', direction);
      setTimeout(() => {
        element.classList.remove('price-updated');
      }, 700);
    });
  }
}
