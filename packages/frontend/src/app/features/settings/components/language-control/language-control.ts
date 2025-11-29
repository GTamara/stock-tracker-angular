import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { TranslocoService } from '@ngneat/transloco';
import { TRANSLOCO_CONF } from '../../../../transloco/transloco-conf';

@Component({
  selector: 'app-lang-control',
  imports: [
    MatMenuModule,
    MatIconModule,

    TitleCasePipe,
    NgTemplateOutlet,
  ],
  templateUrl: './language-control.html',
  styleUrl: './language-control.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LanguageControlComponent {

  private transloco = inject(TranslocoService);

  completeLanguageList = TRANSLOCO_CONF.availableLangs;
  currentLang = signal(this.transloco.getActiveLang());

  switchLanguage(lang: string) {
    this.transloco.setActiveLang(lang);
    this.currentLang.set(lang);
  }

}
