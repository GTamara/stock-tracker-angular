// кастомный загрузчик переводов, который отвечает за загрузку JSON-файлов с переводами для Transloco
// нужен, т.к. Transloco не знает, откуда брать переводы (файловая система, API, база данных). Этот класс сообщает ему как это делать.

import { ApplicationConfig, DEFAULT_CURRENCY_CODE, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';
import { routes } from './routing/app.routes';
import { provideTransloco } from '@ngneat/transloco';
import { TRANSLOCO_CONF } from './transloco/transloco-conf';
import { TranslocoHttpLoader } from './transloco/transloco-loader';
import { PriceWebSocketService } from './core/services/websocket/price-websocket';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withViewTransitions(),
      withComponentInputBinding(),
    ),
    provideTransloco({
      config: TRANSLOCO_CONF,
      loader: TranslocoHttpLoader
    }),
    { provide: LOCALE_ID, useValue: 'ru-RU' }, // или 'en-US'
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'RUB' },
    PriceWebSocketService,
  ]
};
