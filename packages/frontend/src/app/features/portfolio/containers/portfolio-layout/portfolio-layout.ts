import { AfterViewInit, Component, inject } from '@angular/core';
import { PortfolioStoreService } from '../../services/portfolio-store/portfolio-store';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-portfolio-layout',
  imports: [
    RouterOutlet,
    MatIconModule,
    MatTableModule,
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
