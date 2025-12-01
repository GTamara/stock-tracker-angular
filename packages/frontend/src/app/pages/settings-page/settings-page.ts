import { Component } from '@angular/core';
import { ThemeTogglerComponent } from '../../features/settings/components/theme-toggler/theme-toggler';
import { LanguageControlComponent } from '../../features/settings/components/language-control/language-control';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-settings-page',
  imports: [
    ThemeTogglerComponent,
    LanguageControlComponent,

    MatCardModule,
    MatDividerModule,
    MatIconModule,
    MatButtonToggleModule,
  ],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
})
export class SettingsPageComponent {

}
