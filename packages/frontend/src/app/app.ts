import { Component, inject, signal } from '@angular/core';
import { MainLayoutComponent } from './layout/containers/main-layout/main-layout';
import { ThemeService } from './core/services/theme/theme';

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
