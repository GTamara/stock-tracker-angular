import { inject, Injectable, effect, computed, Signal } from '@angular/core';
import { PortfolioBuilderForm, PortfolioFormFactory } from '../portfolio-form-factory/portfolio-form-factory';
import { PortfolioStoreService } from '../../../../services/portfolio-store/portfolio-store';
import { Portfolio, StaticAsset } from '../../../../types/types';
import { toSignal } from '@angular/core/rxjs-interop';
import { getPortfolioData } from '../../../../types/defaulit-portfolio-data';
import { distinctUntilChanged, startWith } from 'rxjs';

@Injectable()
export class PortfolioBuilderDataService {

  private readonly formService = inject(PortfolioFormFactory);
  private readonly portfolioStore = inject(PortfolioStoreService);

  constructor() {
    // изначально заполяем форму данными из стора, как только они в нем появятся.
    // до этого момента форма будет заполнена дефолтными значениями.
    const fillPortfolioFormWithStoredData = effect(() => {
      this.fillPortfolioFormWithStoredData();
    });
  }

  readonly portfolioForm: PortfolioBuilderForm = this.formService.createPortfolioBuilderForm(
    getPortfolioData()
  );

  readonly portfolioSource = this.portfolioStore.portfolioSource;

  private readonly portfolioFormChanges$ = this.portfolioForm.valueChanges.pipe(
    startWith(this.portfolioForm.value),
    distinctUntilChanged((prev, curr) =>
      JSON.stringify(prev) === JSON.stringify(curr)
    ),
  );
  readonly portfolioFormChanges = toSignal(this.portfolioFormChanges$, { initialValue: null });

  private readonly storedAssets: Signal<StaticAsset[]> = this.portfolioStore.storedAssets;
  readonly hasPortfolio: Signal<boolean> = this.portfolioStore.hasPortfolio;

  readonly assetsFormChanges = computed<Partial<StaticAsset>[]>(() => this.portfolioFormChanges()?.assets ?? []);

  // readonly formAssetsWithCategory = computed<Partial<StaticAsset>[]>(() => {
  //   const formAssets = this.formAssets();
  //   const storedAssets = this.storedAssets();
  //   return formAssets.map(asset => ({
  //     instrument: {
  //       category: storedAssets.find(a => a.instrument.symbol === asset.instrument)?.category
  //     },
  //     ...asset,
  //     category: storedAssets.find(a => a.instrument === asset.instrument)?.category,
  //   }));
  // })

  readonly isFormLoaded = computed<boolean>(() => !!this.portfolioSource());

  readonly assetsCount = computed<number>(() => this.assetsFormChanges().length);

  readonly totalAllocation = computed<number>(() => {
    const assets = this.assetsFormChanges();
    return assets.reduce((sum, asset) => sum + (asset.targetPercent ?? 0), 0);
  });

  readonly hasAllocationError = computed<boolean>(() => this.totalAllocation() !== 100);

  readonly totalQuantity = computed<number>(() => {
    const assets = this.assetsFormChanges();
    return assets.reduce((sum, asset) => sum + (asset.quantity ?? 0), 0);
  });

  readonly diversificationScore = computed<number>(() => {
    const assets = this.assetsFormChanges();

    // 1. Баллы за количество активов (0-5)
    const countScore = Math.min(5, assets.length);

    // 2. Баллы за равномерность (0-5)
    let uniformityScore = 0;
    if (assets.length >= 2) {
      const maxShare = Math.max(...assets.map(a => a.targetPercent ?? 0));
      const minShare = Math.min(...assets.map(a => a.targetPercent ?? 0));

      // Коэффициент равномерности: от 0 (всё в одном активе) до 1 (всё поровну)
      const uniformityRatio = 1 - (maxShare - minShare) / 100;
      uniformityScore = Math.max(0, Math.round(uniformityRatio * 5));
    }

    // 3. Штраф за доминирующий актив
    let penalty = 0;
    const dominantAsset = assets.find(a => a.targetPercent ?? 0 > 50);
    if (dominantAsset) {
      penalty = -Math.floor((dominantAsset.targetPercent ?? 0 - 50) / 10);
    }

    return Math.max(0, Math.min(10, countScore + uniformityScore + penalty));
  });

  addAsset(asset: StaticAsset = {} as StaticAsset): void {
    const assetsFormArray = this.portfolioForm.controls.assets;
    this.formService.addAsset(assetsFormArray, asset);
  }

  fillPortfolioFormWithStoredData(): void {
    const data = this.portfolioSource();
    if (data) {
      this.fillPortfolioForm(data);
    }
  }

  fillPortfolioForm(data: Portfolio): void {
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
