import { ChangeDetectionStrategy, Component, inject, Signal, signal } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { TitleCasePipe } from '@angular/common';
import { TranslocoService } from '@ngneat/transloco';
import { TRANSLOCO_CONF } from '../../../../transloco/transloco-conf';
import { LanguageNamePipe } from '../../../../lib/pipes/language-name/language-name-pipe';
import { MatButtonToggleChange, MatButtonToggleModule } from '@angular/material/button-toggle';
import { LanguageService } from '../../../../core/services/language/language';
import { AVAILABLE_LANGUAGES, Language } from '../../../../transloco/transloco-types';

@Component({
  selector: 'app-lang-control',
  imports: [
    MatMenuModule,
    MatIconModule,
    MatButtonToggleModule,

    TitleCasePipe,
    LanguageNamePipe,
  ],
  templateUrl: './language-control.html',
  styleUrl: './language-control.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LanguageControlComponent {


  private languageService = inject(LanguageService);

  completeLanguageList = AVAILABLE_LANGUAGES;
  currentLanguage: Signal<Language | null> = this.languageService.currentLanguage;


  switchLanguage(lang: MatButtonToggleChange) {
    console.log('switchLanguage', lang);
    this.languageService.setLanguage(lang.value);
  }

}
