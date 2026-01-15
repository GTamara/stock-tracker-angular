import { Component, inject } from '@angular/core';
import { ThemeService } from '@core/services/theme/theme';
import { MainLayoutComponent } from '@layout/containers/main-layout/main-layout';
@Component({
  selector: 'app-root',
  imports: [
    MainLayoutComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  themeService = inject(ThemeService);

  constructor() {
    this.themeService.setThemeClass(this.themeService.currentTheme());
  }
}
