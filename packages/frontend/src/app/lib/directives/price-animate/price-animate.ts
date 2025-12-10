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

// import {
//   Directive,
//   HostBinding,
// } from '@angular/core';

// @Directive({
//   selector: '[priceAnimation]',
// })
// export class PriceAnimationDirective {
//   private isUpdated = false;
//   private direction: 'up' | 'down' | null = null;
//   private timeoutId: number | null = null;

//   @HostBinding('class')
//   get hostClasses(): string {
//     const classes: string[] = [];

//     if (this.isUpdated) {
//       classes.push('price-updated');
//     }

//     if (this.direction) {
//       classes.push(this.direction);
//     }

//     return classes.join(' ');
//   }

//   private triggerAnimation(isUp: boolean): void {
//     // сбрасываем предыдущее состояние
//     this.isUpdated = false;
//     this.direction = null;
//     if (this.timeoutId !== null) {
//       clearTimeout(this.timeoutId);
//       this.timeoutId = null;
//     }

//     const dir: 'up' | 'down' = isUp ? 'up' : 'down';

//     // ждём следующий кадр, чтобы CSS-анимация гарантированно перезапустилась
//     requestAnimationFrame(() => {
//       this.direction = dir;
//       this.isUpdated = true;

//       this.timeoutId = window.setTimeout(() => {
//         this.isUpdated = false;
//         // если нужно убрать и направление по окончании:
//         // this.direction = null;
//         this.timeoutId = null;
//       }, 700);
//     });
//   }

//   // вызовите этот метод из директивы, когда меняется цена
//   public animateUp(): void {
//     this.triggerAnimation(true);
//   }

//   public animateDown(): void {
//     this.triggerAnimation(false);
//   }
// }
