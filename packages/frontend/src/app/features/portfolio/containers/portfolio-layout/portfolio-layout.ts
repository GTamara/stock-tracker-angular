import { AfterViewInit, Component, inject } from '@angular/core';
import { PortfolioStoreService } from '../../services/portfolio-store/portfolio-store';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-portfolio-layout',
  imports: [
    RouterOutlet,
    MatIconModule
  ],
  viewProviders: [
    // PortfolioApiService,
    // PortfolioStoreService,
    // MetricsStoreService,
  ],
  providers: [
    RouterModule,
  ],
  templateUrl: './portfolio-layout.html',
  styleUrl: './portfolio-layout.scss',
})
export class PortfolioLayoutComponent implements AfterViewInit {

  private readonly store = inject(PortfolioStoreService);

  ngAfterViewInit(): void {
    this.store.getPortfolio();
    this.store.connectPriceWebsocket();
  }

}
