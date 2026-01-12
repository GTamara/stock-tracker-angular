import { inject, Injectable, signal, effect, computed, Signal } from '@angular/core';
import { PortfolioBuilderForm, PortfolioFormFactory } from '../portfolio-form-factory/portfolio-form-factory';
import { PortfolioStoreService } from '../../../../services/portfolio-store/portfolio-store';
import { Portfolio, PortfolioAsset } from '../../../../types/types';
import { toSignal } from '@angular/core/rxjs-interop';
import { MOCK_INSTRUMENTS } from '../../../../types/mock-data';
import { getPortfolioData } from '../../../../types/defaulit-portfolio-data';
import { EFinancialInstrumentCategories, Instrument, InstrumentWithCategory, isFinancialInstrumentCategoryGuard } from '../../../../../../core/models/financial-instrument';
import { distinctUntilChanged, Observable, startWith, tap } from 'rxjs';

@Injectable()
export class PortfolioBuilderDataService {

  private readonly formService = inject(PortfolioFormFactory);
  private readonly portfolioStore = inject(PortfolioStoreService);

  readonly portfolioForm: PortfolioBuilderForm = this.formService.createPortfolioBuilderForm(
    getPortfolioData()
  );

  private readonly portfolioSource$: Observable<Portfolio | null> = this.portfolioStore.portfolioSelector$;
  private readonly portfolioSource = toSignal<Portfolio | null>(this.portfolioSource$, { initialValue: null });

  private readonly wsData$ = this.portfolioStore.wsData$;
  private readonly wsData = toSignal(this.wsData$);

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

  private readonly storedAssets$ = this.portfolioStore.storedAssets$;
  private readonly storedAssets = toSignal(this.storedAssets$, { initialValue: [] });

  readonly formAssets = computed<Partial<PortfolioAsset>[]>(() => this.formValue()?.assets ?? []);

  readonly formAssetsWithCategory = computed<Partial<PortfolioAsset>[]>(() => {
    const assets = this.formAssets();
    const storedAssets = this.storedAssets();
    return assets.map(asset => ({
      ...asset,
      category: storedAssets.find(a => a.symbol === asset.symbol)?.category,
    }));
  })

  readonly isFormLoaded = computed<boolean>(() => !!this.portfolioSource());

  readonly hasPortfolio$: Observable<boolean> = this.portfolioStore.hasPortfolio$;

  readonly assetsCount = computed<number>(() => this.formAssets().length);

readonly diversificationScore = computed<number>(() => {
  const assets = this.formAssets();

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

  readonly totalAllocation = computed<number>(() => {
    const assets = this.formAssets();
    return assets.reduce((sum, asset) => sum + (asset.targetPercent ?? 0), 0);
  });

  readonly hasAllocationError = computed<boolean>(() => this.totalAllocation() !== 100);

  readonly totalValue = computed<number>(() => {
    const assets = this.formAssetsWithCategory();
    const wsData = this.wsData();

    return assets.reduce((sum, asset) => {
      const category = asset.category;
      const quantity = asset.quantity ?? 0;

      if (isFinancialInstrumentCategoryGuard(category)) {
        const wsAsset = wsData?.[category]?.find(a => a.symbol === asset.symbol);
        if (wsAsset) return sum + wsAsset.price * (asset.quantity ?? 0);
      }

      const price = asset.purchasePrice ?? 0;
      return sum + quantity * price;
    }, 0);
  });

  readonly totalQuantity = computed<number>(() => {
    const assets = this.formAssets();
    return assets.reduce((sum, asset) => sum + (asset.quantity ?? 0), 0);
  });

  readonly dailyChange = computed<{ rubles: number; percent: number }>(() => {
    const assets: Partial<PortfolioAsset>[] = this.formAssetsWithCategory();

    let totalCurrentValue = 0;
    let totalDailyChangeRub = 0;

    assets.forEach(asset => {
      const wsAsset: Instrument | undefined = this.getWsAsset(asset);

      if (!wsAsset) return;

      const quantity: number = asset.quantity || 0;
      const currentPrice = wsAsset.price || 0;
      const dailyChangePerUnit = wsAsset.change || 0;

      // Текущая стоимость позиции
      const currentPositionValue = currentPrice * quantity;
      // Изменение позиции за день в рублях
      const positionDailyChange = dailyChangePerUnit * quantity;

      totalCurrentValue += currentPositionValue;
      totalDailyChangeRub += positionDailyChange;
    });

    // Для процентов нам нужно значение портфеля на начало дня
    // Начальная стоимость = Текущая стоимость - Изменение за день
    const startOfDayValue = totalCurrentValue - totalDailyChangeRub;

    return {
      rubles: totalDailyChangeRub,
      percent: startOfDayValue > 0 ? (totalDailyChangeRub / startOfDayValue) * 100 : 0
    };
  });

  private getWsAsset(asset: Partial<PortfolioAsset>): Instrument | undefined {
    const wsData = this.wsData();
    const category = asset.category;

    if (isFinancialInstrumentCategoryGuard(category)) {
      return wsData?.[category]?.find(a => a.symbol === asset.symbol);
    }
    console.error('Unknown category', category);
    return undefined;
  }

  readonly bestPerformer = computed<{
    symbol: string;
    name: string;
    changePercent: number;
    changeRub: number;
    currentValue: number;
  } | null>(() => {
    const assets = this.formAssetsWithCategory();

    if (assets.length === 0) return null;

    let bestAsset: {
      symbol: string;
      name: string;
      changePercent: number;
      changeRub: number;
      currentValue: number;
    } | null = null;

    let maxChangePercent = -Infinity;

    assets.forEach(asset => {
      const wsAsset: Instrument | undefined = this.getWsAsset(asset);

      if (!wsAsset) return;
      // Используем changePercent из вебсокета, если есть
      const changePercent = wsAsset.changePercent || 0;

      if (changePercent > maxChangePercent) {
        maxChangePercent = changePercent;
        const currentPrice = wsAsset.price || 0;
        const quantity = asset.quantity || 0;

        bestAsset = {
          symbol: asset.symbol ?? '',
          name: asset.name ?? asset.symbol ?? '',
          changePercent: changePercent,
          changeRub: (asset.change || 0) * quantity,
          currentValue: currentPrice * quantity
        };
      }
    });

    return bestAsset;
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

  getAssetInfo(symbol: string): number | null {
    const instrument: InstrumentWithCategory | undefined = MOCK_INSTRUMENTS.find(i => i.symbol === symbol);
    if (!instrument) {
      return null;
    } else {
      return instrument.price;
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
