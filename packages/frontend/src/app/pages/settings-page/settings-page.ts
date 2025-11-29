import { Component } from '@angular/core';
import { ThemeTogglerComponent } from '../../features/settings/components/theme-toggler/theme-toggler';
import { LanguageControlComponent } from '../../features/settings/components/language-control/language-control';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-settings-page',
  imports: [
    ThemeTogglerComponent,
    LanguageControlComponent,
    MatCardModule,
    MatDividerModule,
  ],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
})
export class SettingsPageComponent {

}
