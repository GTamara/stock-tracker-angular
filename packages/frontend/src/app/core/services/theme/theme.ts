import { computed, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { isTheme, Theme } from './theme-types';
@Injectable({
  providedIn: 'root',
})
export class ThemeService {

  private readonly themeStorageKey = 'stock-tracker-theme';
  private readonly _currentTheme: WritableSignal<Theme> = signal(this.getSavedTheme());


  // Public signals
  readonly currentTheme: Signal<Theme> = this._currentTheme.asReadonly();
  readonly isDarkTheme: Signal<boolean> = computed(() => this._currentTheme() === 'dark');


  private getSavedTheme(): Theme {
    let theme: Theme = 'light';
    const savedTheme = localStorage.getItem(this.themeStorageKey);

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    }

    if (savedTheme && isTheme(savedTheme)) {
      theme = savedTheme;
    }

    return theme;
  }

  private saveTheme(theme: Theme): void {
    localStorage.setItem(this.themeStorageKey, theme);
  }

  setTheme(theme: Theme): void {
    this._currentTheme.set(theme);
    this.saveTheme(theme);
  }

  setThemeClass(theme: Theme): void {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
  }

}
