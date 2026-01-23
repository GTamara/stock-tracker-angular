import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-theme-test',
  imports: [
    MatButtonModule,
  ],
  template: `

  <button mat-flat-button primary-color>Primary</button>
  <button mat-flat-button tertiary-color>Tertiary</button>
  <button mat-flat-button secondary-color>secondary</button>
  <button mat-flat-button error-color>Error</button>
  <button mat-flat-button neutral-color>neutral</button>
  <button mat-flat-button accent-color>accent</button>
  `,
  styles: [
    `
      .status-indicator {
        font-size: 24px;
      }
      .connected {
        color: green;
      }
      .disconnected {
        color: gray;
      }
      // .error { color: red; }
      .pending {
        color: orange;
      }

      .status-indicator {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        display: inline-block;
      }
      .status-indicator__ok {
        background-color: green;
      }
      .status-indicator__error {
        background-color: red;
      }
      .status-indicator__connecting {
        background-color: yellow;
      }
    `,
  ],
})
export class ConnectionTestComponent {}
