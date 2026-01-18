import { computed, inject, Injectable } from '@angular/core'
import { ThemeService } from '@core/services/theme/theme';
import { MARKET_PRESENTATION_COLORS_DARK, MARKET_PRESENTATION_COLORS_LIGHT } from './market-presentation-colors-constants';

@Injectable({providedIn: 'root'})
export class MarketPresentationColorsService {

  private readonly themeService = inject(ThemeService);

  private readonly isDarkteme = this.themeService.isDarkTheme;

  readonly colors = computed(() => {
    return this.isDarkteme()
      ? MARKET_PRESENTATION_COLORS_DARK
      : MARKET_PRESENTATION_COLORS_LIGHT;
  });
}
