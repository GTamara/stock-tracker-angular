import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatNavList } from '@angular/material/list';
import { RouterLink, RouterModule } from '@angular/router';
import { ERoute } from '../../../routing/types';

@Component({
  selector: 'app-sidenav-menu',
  imports: [
    RouterLink,
    RouterModule,

    MatNavList,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './sidenav-menu.html',
  styleUrl: './sidenav-menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidenavMenuComponent {

  Eroute = ERoute;

  menuItems = [
    {
      route: ERoute.BOARD,
      title: 'Dashboard',
      icon: 'table_chart',
      exact: true,
    },
    {
      route: ERoute.MARKETS,
      title: 'Markets',
      icon: 'grid_view',
      exact: false,
    },
    {
      route: ERoute.FAVORITES,
      title: 'Favorites',
      icon: 'star',
      exact: true
    },
    {
      route: ERoute.PORTFOLIO,
      title: 'Portfolio',
      icon: 'donut_large',
      exact: false,
    },
    {
      route: `${ERoute.PORTFOLIO}/edit`,
      title: 'Investment Builder',
      icon: 'pie_chart',
      exact: true
    },
    {
      route: ERoute.PORTFOLIO_VIEWER,
      title: 'Portfolio Viewer',
      icon: 'donut_large',
      exact: true
    },
    {
      route: ERoute.SETTINGS,
      title: 'Settings',
      icon: 'settings',
      exact: true
    },
    {
      route: ERoute.THEME_TEST,
      title: 'Theme Test',
      icon: 'palette',
      exact: true
    },
  ];


}
