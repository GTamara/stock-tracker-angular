import { inject, Injectable, effect, computed, Signal, WritableSignal, signal } from '@angular/core';
import { PortfolioFormFactory } from '../portfolio-form-factory/portfolio-form-factory';
import { PortfolioStoreService } from '../../../../services/portfolio-store/portfolio-store';
import { Portfolio, StaticAsset } from '../../../../types/types';
import { toSignal } from '@angular/core/rxjs-interop';
import { getPortfolioData } from '../../../../types/defaulit-portfolio-data';
import { distinctUntilChanged, startWith, tap } from 'rxjs';
import { EMarkets } from '@core/models/financial-instrument';
import { FormGroup } from '@angular/forms';
import { AssetFormGroup, AssetViewModel, PortfolioBuilderForm } from '../../types/asset-view-model';

@Injectable()
export class PortfolioBuilderDataService {

  private readonly formService = inject(PortfolioFormFactory);
  private readonly portfolioStore = inject(PortfolioStoreService);

  private readonly _assetViewModels: WritableSignal<AssetViewModel[]> = signal([]);
  readonly assetViewModels = this._assetViewModels.asReadonly();

  // изначально заполяем форму данными из стора, как только они в нем появятся.
  // до этого момента форма будет заполнена дефолтными значениями.
  private readonly fillFormWithStoredData = effect(() => {
    this.fillPortfolioFormWithStoredData();
  });

  readonly portfolioForm: PortfolioBuilderForm = this.formService.createPortfolioBuilderForm(
    getPortfolioData()
  );

  readonly portfolioSource = this.portfolioStore.portfolioSource;

  private readonly portfolioFormChanges$ = this.portfolioForm.valueChanges.pipe(
    startWith(this.portfolioForm.value),
    distinctUntilChanged((prev, curr) =>
      JSON.stringify(prev) === JSON.stringify(curr)
    ),
    tap(() => {
      const models = this.portfolioForm.controls.assets.controls.map((asset, index) => ({
        asset: asset,
        index,
        category: this.getAssetCategory(index),
      }));
      this._assetViewModels.set(models);
    }),
  );

  readonly portfolioFormChanges = toSignal(this.portfolioFormChanges$, { initialValue: null });

  // private readonly storedAssets: Signal<StaticAsset[]> = this.portfolioStore.storedAssets;
  // readonly hasPortfolio: Signal<boolean> = this.portfolioStore.hasPortfolio;

  readonly assetsFormChanges = computed(() => this.portfolioFormChanges()?.assets ?? []);

  readonly isFormLoaded = computed<boolean>(() => !!this.portfolioSource());

  // readonly assetViewModels = computed(() => {
  //   const assets = this.assetsFormChanges();

  //   return assets.map((asset, index) => ({
  //     asset: asset as AssetFormGroup,
  //     index,
  //     category: this.getAssetCategory(index),
  //   }))
  // })

  protected getAssetCategory(i: number): EMarkets | undefined {
    return this.portfolioForm.controls.assets.at(i).controls.instrument?.value?.category;
  }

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
