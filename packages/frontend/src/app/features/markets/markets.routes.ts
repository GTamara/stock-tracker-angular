import { Routes } from '@angular/router';
import { MarketsLayoutComponent } from './containers/markets-layout/markets-layout';
import { MarketTabComponent } from './containers/market-tab/market-tab';

export const MARKETS_ROUTES: Routes = [
  {
    path: '',
    component: MarketsLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'stocks',
        pathMatch: 'full',
      },
      {
        path: ':type',
        component: MarketTabComponent,
      }
    ],
  },
]
