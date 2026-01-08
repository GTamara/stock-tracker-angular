import { Routes } from '@angular/router';
import { PortfolioLayoutComponent } from './containers/portfolio-layout/portfolio-layout';
import { PortfolioViewerComponent } from './children-features/portfolio-viewer/containers/portfolio-viewer/portfolio-viewer';
import { PortfolioBuilderComponent } from './children-features/portfolio-builder/containers/portfoilo-builder/portfoilo-builder';
import { PortfolioStoreService } from './services/portfolio-store/portfolio-store';
import { PortfolioApiService } from './services/portfolio-api/portfolio-api';
import { PortfolioFormFactory } from './children-features/portfolio-builder/services/portfolio-form-factory/portfolio-form-factory';
import { PortfolioBuilderDataService } from './children-features/portfolio-builder/services/portfolio-builder-data/portfolio-builder-data';
import { PriceWebSocketService } from '../../core/services/websocket/price-websocket';
import { WebSocketConnectionFactory } from '../../core/services/websocket/websocket-connection-factory';

export const PORTFOLIO_ROUTES: Routes = [
  {
    path: '',
    component: PortfolioLayoutComponent,
    providers: [
      WebSocketConnectionFactory,
      PriceWebSocketService,
      PortfolioApiService,
      // PortfolioBuilderFormService,
      PortfolioStoreService,
      // PortfolioBuilderStoreService,
      {
        provide: 'DEBUG',
        useValue: () => console.log('🟡 PARENT ROUTE PROVIDERS INIT')
      }
    ],

    children: [
      {
        path: '',
        providers: [
          PortfolioFormFactory, // TODO: should remove later!!!
          PortfolioBuilderDataService, // TODO: should remove later!!!
        ],
        component: PortfolioViewerComponent,
        pathMatch: 'full',
      },
      {
        path: 'edit',
        component: PortfolioBuilderComponent,
        providers: [
          PortfolioFormFactory,
          PortfolioBuilderDataService,
          {
            provide: 'DEBUG_CHILD',
            useValue: () => console.log('🟢 CHILD ROUTE PROVIDERS INIT')
          }
        ]
      }
    ],
  },
]
