import { computed, inject, Injectable, Signal } from '@angular/core';
import { PortfolioStoreService } from '../../../../services/portfolio-store/portfolio-store';
import { toSignal, ToSignalOptions } from '@angular/core/rxjs-interop';
import { Portfolio, PortfolioAsset } from '../../../../types/types';
import { Observable, startWith } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PortfoloViewerDataService {

  private readonly portfolioStore = inject(PortfolioStoreService);

  private readonly portfolioSource$: Observable<Portfolio | null>
    = this.portfolioStore.portfolioSelector$;

  readonly portfolioSource = toSignal<Portfolio | null>(
    this.portfolioSource$,
    { initialValue: null },
  );

  readonly hasPortfolio: Signal<boolean> = computed(() => !!this.portfolioSource());

  // readonly assets: Signal<PortfolioAsset[]> = computed(
  //   () => this.portfolioSource()?.assets ?? []
  // );

  // readonly assets = toSignal<PortfolioAsset[]>(
  //   this.portfolioStore.storedAssets.pipe(
  //   startWith([] as PortfolioAsset[])
  // ));

  readonly assets: Signal<PortfolioAsset[]> = toSignal(
    this.portfolioStore.storedAssets$,
    { initialValue: [] as PortfolioAsset[] }
  );
}
