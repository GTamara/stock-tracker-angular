import { inject, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { PortfolioStoreService } from '../../../../services/portfolio-store/portfolio-store';
import { Portfolio, PortfolioAsset } from '../../../../types/types';
import { Observable } from 'rxjs';

type State = {};

const defaultState = {};

@Injectable()
export class MetricsStoreService extends ComponentStore<State> {

  private readonly portfolioStore = inject(PortfolioStoreService);

  readonly portfolioSelector: Observable<Portfolio | null>
    = this.portfolioStore.portfolioSelector;

  readonly metricsSelector: Observable<PortfolioAsset[] | undefined>
    = this.portfolioStore.select((state) => state.portfolio?.assets);

  readonly hasPortfolio = this.portfolioStore.select(state => !!state.portfolio);

  readonly assetsCount = this.portfolioStore.select(
    this.metricsSelector,
    assets => assets ? assets.length : 0,
  );

  readonly diversificationScore: Observable<number> = this.select(
    this.hasPortfolio,
    this.metricsSelector,
    (hasPortfolio, assets) => {
      if (!hasPortfolio || !assets) return 0;
      if (assets && assets.length < 3) return 3;
      const maxAllocation = Math.max(...assets.map(a => a.targetPercent));
      return Math.max(1, Math.min(10, Math.round((100 - maxAllocation) / 5)));
    },
  );

  readonly totalAllocationSelector: Observable<number> = this.select(
    this.metricsSelector,
    assets => assets ? assets.reduce((sum, asset) => sum + asset.targetPercent, 0) : 0
  );

  readonly hasAllocationError = this.select(
    this.totalAllocationSelector,
    totalAllocation => totalAllocation !== 100,
  );

  readonly totalValueSelector: Observable<number> = this.select(
    this.metricsSelector,
    assets => assets ? assets.reduce((sum, asset) => sum + asset.purchasePrice, 0) : 0
  )

  readonly totalQuantitySelector: Observable<number> = this.select(
    this.metricsSelector,
    assets => assets ? assets.reduce((sum, asset) => sum + asset.quantity, 0) : 0
  )
}
