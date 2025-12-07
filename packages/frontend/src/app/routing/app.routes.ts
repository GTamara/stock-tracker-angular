import { Routes } from '@angular/router';
import { ERoute } from './types';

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
    path: ERoute.BONDS,
    loadComponent: () => import('../pages/data-grid-page/data-grid-page')
      .then(m => m.DataGridPageComponent),
    data: {
       title: 'Мои облигации',
       icon: 'corporate_fare',
    },
  },
  {
    path: ERoute.DATA_GRID,
    loadComponent: () => import('../pages/data-grid-page/data-grid-page')
      .then(m => m.DataGridPageComponent),
  },
  {
    path: '**',
    redirectTo: ERoute.BOARD,
  },
];
