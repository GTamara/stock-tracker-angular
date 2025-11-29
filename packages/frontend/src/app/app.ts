import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConnectionTestComponent } from './components/connection-test/connection-test.component';
import { MainLayoutComponent } from './layout/containers/main-layout/main-layout';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ConnectionTestComponent,
    MainLayoutComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
