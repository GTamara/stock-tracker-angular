import { Routes } from '@angular/router';
import { PortfolioLayoutComponent } from './containers/portfolio-layout/portfolio-layout';
import { PortfolioViewerComponent } from './children-features/portfolio-viewer/containers/portfolio-viewer/portfolio-viewer';
import { PortfolioBuilderComponent } from './children-features/portfolio-builder/containers/portfoilo-builder/portfoilo-builder';
import { PortfolioStoreService } from './services/portfolio-store/portfolio-store';
import { PortfolioApiService } from './services/portfolio-api/portfolio-api';
import { MetricsStoreService } from './children-features/portfolio-builder/services/metrics-store/metrics-store';
import { PortfolioFormFactory } from './children-features/portfolio-builder/services/portfolio-form-factory/portfolio-form-factory';
import { PortfolioBuilderStoreService } from './children-features/portfolio-builder/services/portfolio-builder-store/portfolio-builder-store';

export const PORTFOLIO_ROUTES: Routes = [
  {
    path: '',
    component: PortfolioLayoutComponent,
    providers: [
      PortfolioApiService,
      // PortfolioBuilderFormService,
      PortfolioStoreService,
      MetricsStoreService,
      // PortfolioBuilderStoreService,
      {
        provide: 'DEBUG',
        useValue: () => console.log('🟡 PARENT ROUTE PROVIDERS INIT')
      }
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
        providers: [
          PortfolioFormFactory,
          PortfolioBuilderStoreService,
          {
            provide: 'DEBUG_CHILD',
            useValue: () => console.log('🟢 CHILD ROUTE PROVIDERS INIT')
          }
        ]
      }
    ],
  },
]
