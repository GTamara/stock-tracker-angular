import { computed, inject, Injectable, LOCALE_ID, signal } from '@angular/core';

export type Locale = 'ru-RU' | 'en-US';

@Injectable({
  providedIn: 'root',
})
export class LocaleService {

  private readonly localeId: string = inject(LOCALE_ID);
  private readonly _userLocale = signal<Locale>(this.localeId as Locale);

  readonly locale = this._userLocale.asReadonly();

  setLocale(locale: Locale): void {
    this._userLocale.set(locale);
  }

  formatCurrency(amount: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat(this._userLocale(), {
      style: 'currency',
      currency: currency
    }).format(amount);
  }

  formatDate(date: Date, style: 'full' | 'long' | 'medium' | 'short' = 'medium'): string {
    return new Intl.DateTimeFormat(this._userLocale(), {
      dateStyle: style
    }).format(date);
  }

  formatNumber(value: number, options?: Intl.NumberFormatOptions): string {
    return new Intl.NumberFormat(this._userLocale(), options).format(value);
  }

  private isValidLocale(locale: string | null): boolean {
    return locale === 'ru-RU' || locale === 'en-US';
  }

    // Вычисляемые сигналы для форматов
  readonly dateFormat = computed(() =>
    this._userLocale() === 'ru-RU' ? 'dd.MM.yyyy' : 'MM/dd/yyyy'
  );

  readonly currencySymbol = computed(() =>
    this._userLocale() === 'ru-RU' ? '₽' : '$'
  );
}
