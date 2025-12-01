import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ThemeService } from '../../../../core/services/theme/theme';
import { Theme } from '../../../../core/services/theme/theme-types';

@Component({
  selector: 'app-theme-toggler',
  imports: [
    FormsModule,

    MatSlideToggleModule,
  ],
  templateUrl: './theme-toggler.html',
  styleUrl: './theme-toggler.scss',
})
export class ThemeTogglerComponent {

  private readonly themeService = inject(ThemeService);
  currentTheme = this.themeService.currentTheme;
  isDarkTheme = this.themeService.isDarkTheme;

  handleChange(evt: MatSlideToggleChange): void {
    console.log('evt', evt)
    const theme = evt.checked ? 'dark' : 'light';
    this.themeService.setTheme(theme);
    this.setThemeClass(this.currentTheme());
  }

  ngAfterViewInit(): void {
    this.setThemeClass(this.currentTheme());
  }

  private setThemeClass(theme: Theme): void {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
  }
}
