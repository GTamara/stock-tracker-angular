import { inject, Injectable, signal, effect, computed, Signal } from '@angular/core';
import { PortfolioBuilderForm, PortfolioFormFactory } from '../portfolio-form-factory/portfolio-form-factory';
import { PortfolioStoreService } from '../../../../services/portfolio-store/portfolio-store';
import { Portfolio, PortfolioAsset } from '../../../../types/types';
import { toSignal } from '@angular/core/rxjs-interop';
import { MOCK_INSTRUMENTS } from '../../../../types/mock-data';
import { getPortfolioData } from '../../../../types/defaulit-portfolio-data';
import { InstrumentWithCategory } from '../../../../../../core/models/financial-instrument';
import { distinctUntilChanged, startWith, tap } from 'rxjs';

@Injectable()
export class PortfolioBuilderStoreService {

  private readonly formService = inject(PortfolioFormFactory);
  private readonly portfolioStore = inject(PortfolioStoreService);

  readonly portfolioForm: PortfolioBuilderForm = this.formService.createPortfolioBuilderForm(
    getPortfolioData()
  );

  private readonly portfolioSource$ = this.portfolioStore.portfolioSelector;
  private readonly portfolioSource = toSignal(this.portfolioSource$, { initialValue: null });

  private readonly formValue$ = this.portfolioForm.valueChanges.pipe(
    startWith(this.portfolioForm.value),
    distinctUntilChanged((prev, curr) =>
      JSON.stringify(prev) === JSON.stringify(curr)
    ),
  );
  readonly formValue = toSignal(this.formValue$, { initialValue: null });

  constructor() {
    const fillPortfolioFormWithStoredData = effect(() => {
      this.fillPortfolioFormWithStoredData();
    });
  }

  readonly assets = computed(() => this.formValue()?.assets ?? []);

  readonly isFormLoaded = computed(() => !!this.portfolioSource());
  readonly hasPortfolio = this.portfolioStore.hasPortfolio;
  readonly assetsCount = computed(() => this.assets().length);
  readonly diversificationScore = computed(() => {
    const assets = this.assets();

    if (!assets.length) return 0;
    if (assets && assets.length < 3) return 3;
    const maxAllocation = Math.max(...assets.map(a => a.targetPercent ?? -1));
    return Math.max(1, Math.min(10, Math.round((100 - maxAllocation) / 5)));
  });
  readonly totalAllocation = computed(() => {
    const assets = this.assets();
    return assets.reduce((sum, asset) => sum + (asset.targetPercent ?? 0), 0);
  });
  readonly hasAllocationError = computed(() => this.totalAllocation() !== 100);
  readonly totalValue = computed(() => {
    const assets = this.assets();
    return assets.reduce((sum, asset) => {
      const quantity = asset.quantity ?? 0;
      const price = asset.purchasePrice ?? 0;
      return sum + quantity * price;
    }, 0);
  });
  readonly totalQuantity = computed(() => {
    const assets = this.assets();
    return assets.reduce((sum, asset) => sum + (asset.quantity ?? 0), 0);
  });

  fillPortfolioFormWithStoredData(): void {
    const data = this.portfolioSource();
    if (data) {
      this.fillPortfolioForm(data);
    }
  }

  addAsset(asset: PortfolioAsset = {} as PortfolioAsset): void {
    const assetsFormArray = this.portfolioForm.controls.assets;
    this.formService.addAsset(assetsFormArray, asset);
  }

  getAssetInfo(symbol: string) {
    const instrument: InstrumentWithCategory | undefined = MOCK_INSTRUMENTS.find(i => i.symbol === symbol);
    if (!instrument) {
      return null;
    } else {
      return instrument.price;

    }
  }

  fillPortfolioForm(data: Portfolio) {
    this.portfolioForm.patchValue({
      name: data?.name,
      description: data?.description,
    });
    this.portfolioForm.controls.assets.clear();
    data?.assets.forEach((asset) => this.addAsset(asset));
  }

  savePortfolio(portfoilo: Portfolio): void {
    this.portfolioStore.savePortfolio(portfoilo);
  }

}
