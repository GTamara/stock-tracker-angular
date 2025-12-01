import { Component } from '@angular/core';
import { DashboardComponent } from '../../features/dashboard/containers/dashboard/dashboard';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    DashboardComponent,
  ],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPageComponent {

}
