import { Component, computed, inject, Signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { PortfoloViewerDataService } from '../../services/portfolio-viewer-data/portfolio-viewer-data';
import { Portfolio, PortfolioAsset } from '../../../../types/types';

export interface Holding {
  symbol: string;
  targetPercent: number;
}

@Component({
  selector: 'app-insights-grid',
  imports: [
    MatCardModule,
    MatIconModule,
    MatProgressBarModule,
  ],
  templateUrl: './insights-grid.html',
  styleUrl: './insights-grid.scss',
})
export class InsightsGridComponent {

  private readonly dataService = inject(PortfoloViewerDataService);

  protected readonly diversificationScore = this.dataService.diversificationScore;
  private readonly assets: Signal<PortfolioAsset[]> = this.dataService.storedAssets;
  private readonly portfolioSource: Signal<Portfolio | null> = this.dataService.portfolioSource;

  protected readonly progressBarUI = computed(() => {
    const score = this.diversificationScore();
    if (score === null) return;
    if (score > 7) {
      return {
        score: 'positive',
        icon: 'check_circle',
        title: 'Well diversified',
      }
    } else if (score > 4) {
      return {
        score: 'warning',
        icon: 'info',
        title: 'Moderate diversification',
      }
    } else {
      return {
        score: 'negative',
        icon: 'warning',
        title: 'Consider adding more assets',
      }
    }
  });

protected readonly topHoldings = computed(() => {
  const assets = this.assets();
  if (!assets || assets.length === 0) return [];

  return [...assets]
    .sort((a, b) => b.targetPercent - a.targetPercent)
    .slice(0, 5)
    .map(asset => ({
      symbol: asset.instrument.symbol,
      targetPercent: asset.targetPercent,
      name: asset.instrument.name,
    }));
});

protected readonly riskLevel = computed(() => {
  const riskLevel = this.portfolioSource()?.riskLevel;
  if (!riskLevel) return 50;

  return riskLevel;
});

}
