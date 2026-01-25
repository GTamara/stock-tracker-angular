import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ThemeService } from '@core/services/theme/theme';

@Component({
  selector: 'app-theme-toggler',
  imports: [
    FormsModule,

    MatSlideToggleModule,
  ],
  templateUrl: './theme-toggler.html',
})
export class ThemeTogglerComponent {

  private readonly themeService = inject(ThemeService);
  currentTheme = this.themeService.currentTheme;
  isDarkTheme = this.themeService.isDarkTheme;

  handleChange(evt: MatSlideToggleChange): void {
    const theme = evt.checked ? 'dark' : 'light';
    this.themeService.setTheme(theme);
    this.themeService.setThemeClass(this.currentTheme());
  }

}
