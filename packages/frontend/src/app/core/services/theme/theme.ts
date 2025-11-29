import { computed, Injectable, signal, WritableSignal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {

  private readonly themeKey = 'stock-tracker-theme';
  currentTheme: WritableSignal<Theme> = signal(this.getSavedTheme());
  isDarkTheme = computed(() => this.currentTheme() === 'dark');

  private getSavedTheme(): Theme {
    let theme: Theme = 'light';
    const savedTheme = localStorage.getItem(this.themeKey);

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    }

    if (savedTheme && this.isTheme(savedTheme)) {
      theme = savedTheme;
    }

    this.applyTheme(theme);
    return theme;
  }

  private isTheme(value: string): value is Theme {
    return value === 'light' || value === 'dark';
  }

  private saveTheme(theme: Theme): void {
    localStorage.setItem(this.themeKey, theme);
  }

  private applyTheme(theme: Theme): void {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
  }

  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    this.saveTheme(theme);
    this.applyTheme(theme);
  }
}
