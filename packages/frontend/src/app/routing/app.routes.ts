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
    loadComponent: () => import('../features/dashboard/containers/dashboard/dashboard')
      .then(m => m.DashboardComponent),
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
    path: `${ERoute.MARKETS}`,
    loadChildren: () => import('../features/markets/markets.routes')
      .then(m => m.MARKETS_ROUTES),
  },
  {
    path: `${ERoute.FAVORITES}`,
    loadComponent: () => import('../features/favorites/containers/favorites/favorites')
      .then(m => m.FavoritesTabComponent),
  },
  {
    path: `${ERoute.INVESTMENT_BUILDER}`,
    loadComponent: () => import('../features/portfolio/children-features/portfolio-builder/containers/portfoilo-builder/portfoilo-builder')
      .then(m => m.PortfolioBuilderComponent),
  },
  {
    path: ERoute.PORTFOLIO_VIEWER,
    loadComponent: () => import('../features/portfolio/children-features/portfolio-viewer/containers/portfolio-viewer/portfolio-viewer')
      .then(m => m.PortfolioViewerComponent),
  },
  {
    path: ERoute.PORTFOLIO,
    loadChildren: () => import('../features/portfolio/portfolio.routes')
      .then(m => m.PORTFOLIO_ROUTES),
  },
  {
    path: '**',
    redirectTo: ERoute.BOARD,
  },
];
