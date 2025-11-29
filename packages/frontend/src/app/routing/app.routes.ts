import { Routes } from '@angular/router';
import { ERoute } from './types';

export const routes: Routes = [

  // {
  //   path: '',
  //   redirectTo: ERoute.BACKLOG,
  //   pathMatch: 'full',
  // },
  // {
  //   path: ERoute.BOARD,
  //   loadComponent: () => import('../pages/board/board-page/board-page')
  //     .then(m => m.BoardPageComponent),
  // },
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
