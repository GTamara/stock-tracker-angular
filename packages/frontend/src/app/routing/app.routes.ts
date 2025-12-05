import { Routes } from '@angular/router';
import { ERoute } from './types';
import { PriceWebSocketService } from '../core/services/websocket/price-websocket';

export const routes: Routes = [

  {
    path: '',
    redirectTo: ERoute.BOARD,
    pathMatch: 'full',
  },
    {
    path: ERoute.BOARD,
    loadComponent: () => import('../pages/dashboard-page/dashboard-page')
      .then(m => m.DashboardPageComponent),
    // providers: [
    //   PriceWebSocketService,
    // ],
  },
  {
    path: ERoute.SETTINGS,
    loadComponent: () => import('../pages/settings-page/settings-page')
      .then(m => m.SettingsPageComponent),
  },
  {
    path: ERoute.THEME_TEST,
    loadComponent: () => import('../lib/ui/connection-test/connection-test.component')
      .then(m => m.ConnectionTestComponent),
  },

  {
    path: '**',
    redirectTo: ERoute.BOARD,
  },
];
