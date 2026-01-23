import { effect, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { isLanguageType, Language } from '../../../transloco/transloco-types';
import { TranslocoService } from '@ngneat/transloco';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {

  private transloco: TranslocoService = inject(TranslocoService);

  private readonly languageStorageKey = 'stock-tracker-language';

  private readonly _currentLanguage: WritableSignal<Language | null> = signal(this.getSavedLanguage());
  readonly currentLanguage: Signal<Language | null> = this._currentLanguage.asReadonly();

  constructor() {
    const setAppLanguage = effect(() => {
      const currentLang = this._currentLanguage();
      if (currentLang) {
        this.transloco.setActiveLang(currentLang);
      }
    });
  }

  getSavedLanguage(): Language {
    const savedLang = localStorage.getItem(this.languageStorageKey);
    if (isLanguageType(savedLang)) {
      return savedLang;
    }
    return this.getActiveLang();
  }

  private saveLanguage(lang: Language): void {
    localStorage.setItem(this.languageStorageKey, lang);
  }

  setLanguage(lang: Language): void {
    this._currentLanguage.set(lang);
    this.saveLanguage(lang);
  }

  getActiveLang () {
    const activeLang = this.transloco.getActiveLang();
    console.log('activeLang', activeLang);
    if (isLanguageType(activeLang)) {
      return activeLang;
    }
    throw new Error('Language not found');
  }
}
