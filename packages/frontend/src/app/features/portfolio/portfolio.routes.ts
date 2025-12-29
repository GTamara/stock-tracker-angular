import { Routes } from '@angular/router';
import { PortfolioLayoutComponent } from './containers/portfolio-layout/portfolio-layout';
import { PortfolioViewerComponent } from './children-features/portfolio-viewer/containers/portfolio-viewer/portfolio-viewer';
import { PortfolioBuilderComponent } from './children-features/portfolio-builder/containers/portfoilo-builder/portfoilo-builder';
import { PortfolioStoreService } from './services/portfolio-store/portfolio-store';
import { PortfolioApiService } from './services/portfolio-api/portfolio-api';
import { MetricsStoreService } from './children-features/portfolio-builder/services/metrics-store/metrics-store';

export const PORTFOLIO_ROUTES: Routes = [
  {
    path: '',
    component: PortfolioLayoutComponent,
    providers: [
      PortfolioApiService,
      PortfolioStoreService,
      MetricsStoreService,
    ],

    children: [
      {
        path: '',

        component: PortfolioViewerComponent,
        pathMatch: 'full',
      },
      {
        path: 'edit',
        component: PortfolioBuilderComponent,
      }
    ],
  },
]
