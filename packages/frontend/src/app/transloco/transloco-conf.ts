import { isDevMode } from '@angular/core';
import { TranslocoOptions } from '@ngneat/transloco';
import { AVAILABLE_LANGUAGES } from './transloco-types';

export const TRANSLOCO_CONF: TranslocoOptions['config'] = {
  availableLangs: [...AVAILABLE_LANGUAGES],
  defaultLang: 'ru',
  fallbackLang: 'ru',
  reRenderOnLangChange: true,
  prodMode: !isDevMode(),
};
