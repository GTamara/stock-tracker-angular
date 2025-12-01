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
  },
  {
    path: ERoute.SETTINGS,
    loadComponent: () => import('../pages/settings-page/settings-page')
      .then(m => m.SettingsPageComponent),
  },
  // {
  //   path: ERoute.BACKLOG,
  //   loadComponent: () => import('../pages/backlog/backlog-page/backlog-page')
  //     .then(m => m.BacklogPageComponent),
  // },
  // {
  //   path: `${ERoute.BACKLOG}/:selectedItemId`,
  //   loadComponent: () => import('../pages/backlog/backlog-page/backlog-page')
  //     .then(m => m.BacklogPageComponent),
  // },

  {
    path: '**',
    redirectTo: ERoute.BOARD,
  },
];
