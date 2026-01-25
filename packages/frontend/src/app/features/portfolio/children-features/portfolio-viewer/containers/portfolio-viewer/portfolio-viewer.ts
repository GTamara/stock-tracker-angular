import { Component, computed, inject, Signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PortfoloViewerDataService } from '../../services/portfolio-viewer-data/portfolio-viewer-data';
import { PortfolioMenuComponent } from '../../components/portfolio-menu/portfolio-menu';
import { TranslocoPipe } from '@ngneat/transloco';
import { AssetsTableComponent } from '../../components/assets-table/assets-table';
import { LiveAsset, Portfolio, StaticAsset } from '../../../../types/types';
import { ViewerMetricsGridComponent } from '../../components/viewer-metrics-grid/viewer-metrics-grid';
import { InsightsGridComponent } from '../../components/insights-grid/insights-grid';
import { SvgDonutChartComponent } from '@lib/ui/svg-donut-chart/svg-donut-chart';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ALL_FI_KEYS } from '@core/models/financial-instrument';
import { Router } from '@angular/router';
import { SpinnerComponent } from "@lib/ui/spinner/spinner";
import { Observable } from 'rxjs';
@Component({
  selector: 'app-portfolio-viewer',
  imports: [
    SvgDonutChartComponent,
    PortfolioMenuComponent,
    ViewerMetricsGridComponent,
    AssetsTableComponent,
    InsightsGridComponent,

    DatePipe,
    TranslocoPipe,
    AsyncPipe,

    MatIconModule,
    MatCardModule,
    MatMenuModule,
    MatChipsModule,
    MatTableModule,
    MatDividerModule,
    MatTooltipModule,
    MatProgressBarModule,
    MatButtonModule,
    SpinnerComponent
],
  providers: [PortfoloViewerDataService],
  templateUrl: './portfolio-viewer.html',
  styleUrl: './portfolio-viewer.scss',
})
export class PortfolioViewerComponent {

  private readonly dataService = inject(PortfoloViewerDataService);
  private readonly router = inject(Router);

  protected readonly portfolioSource: Signal<Portfolio | null>
    = this.dataService.portfolioSource;

  protected readonly hasPortfolio: Signal<boolean> = this.dataService.hasPortfolio;
  protected readonly assets: Signal<StaticAsset[]> = this.dataService.storedAssets;
  protected readonly totalValue: Signal<number> = this.dataService.totalValue;
  protected readonly dailyChange: Signal<{ rubles: number; percent: number }>
    = this.dataService.dailyChange;

  protected readonly wsAssetsData: Signal<LiveAsset[] | undefined> = this.dataService.wsAssetsData;
  protected readonly isWSLoading$: Observable<boolean> = this.dataService.isWSLoading$;

  protected readonly donutChartSource = computed(() => {
    const assets = this.assets();

    return assets.map((asset) => ({
      symbol: asset.instrument?.[ALL_FI_KEYS.SYMBOL],
      percent: asset.targetPercent
    }));
  });

  // UI состояния
  performanceClass = computed(() => this.dailyChange().rubles >= 0 ? 'positive-chip' : 'negative-chip');
  performanceIcon = computed(() => this.dailyChange().rubles >= 0 ? 'trending_up' : 'trending_down');
  performanceText = computed(() => this.dailyChange().rubles >= 0 ? 'Up today' : 'Down today');

  exportToCsv(): void {
    console.log('Export to CSV');
  }

  sharePortfolio(): void {
    console.log('Share portfolio');
  }

  rebalancePortfolio(): void {
    this.router.navigate(['/portfolio', 'edit']);
  }

  onEdit(): void {
    this.router.navigate(['/portfolio', 'edit']);;
  }
}
