import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatNavList } from '@angular/material/list';
import { RouterLink, RouterModule } from '@angular/router';
import { TranslocoPipe } from '@ngneat/transloco';
import { ERoute } from '@routing/types';

@Component({
  selector: 'app-sidenav-menu',
  imports: [
    RouterLink,
    RouterModule,
    TranslocoPipe,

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
      title: 'sideMenu.investments',
      icon: 'table_chart',
      exact: true,
    },
    {
      route: ERoute.MARKETS,
      title: 'sideMenu.markets',
      icon: 'grid_view',
      exact: false,
    },
    {
      route: ERoute.FAVORITES,
      title: 'sideMenu.favorites',
      icon: 'star',
      exact: true
    },
    {
      route: `${ERoute.PORTFOLIO}/edit`,
      title: 'sideMenu.portfolioBuilder',
      icon: 'pie_chart',
      exact: true
    },
    {
      route: ERoute.PORTFOLIO,
      title: 'sideMenu.portfolio',
      icon: 'donut_large',
      exact: true
    },
    {
      route: ERoute.SETTINGS,
      title: 'sideMenu.settings',
      icon: 'settings',
      exact: true
    },
    {
      route: ERoute.THEME_TEST,
      title: 'sideMenu.themeTest',
      icon: 'palette',
      exact: true
    },
  ];


}
