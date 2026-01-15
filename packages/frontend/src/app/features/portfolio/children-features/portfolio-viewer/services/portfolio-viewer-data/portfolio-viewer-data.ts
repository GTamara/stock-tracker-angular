import { computed, inject, Injectable, Signal } from '@angular/core';
import { PortfolioStoreService } from '../../../../services/portfolio-store/portfolio-store';
import { Portfolio, PortfolioAsset } from '../../../../types/types';
import { SourceInstrumentsDataByCategory } from '@core/services/websocket/types';
import { EFinancialInstrumentCategories, Instrument, isFinancialInstrumentCategoryGuard } from '@core/models/financial-instrument';

@Injectable({
  providedIn: 'root',
})
export class PortfoloViewerDataService {

  private readonly portfolioStore = inject(PortfolioStoreService);

  readonly hasPortfolio: Signal<boolean> = this.portfolioStore.hasPortfolio;
  readonly storedAssets: Signal<PortfolioAsset[]> = this.portfolioStore.storedAssets;
  readonly portfolioSource: Signal<Portfolio | null> = this.portfolioStore.portfolioSource;

  readonly wsSourceData: Signal<SourceInstrumentsDataByCategory | undefined> = this.portfolioStore.wsSourceData;
  readonly isConnectionReady: Signal<boolean | undefined> = this.portfolioStore.isConnectionReady;

  readonly wsAssetsData: Signal<PortfolioAsset[]> = computed(() => {
    const assets: PortfolioAsset[] = this.storedAssets();

    return assets.map(asset => {
      const newAsset = {
        ...asset,
        instrument: this.getWsAsset(asset) as Instrument,
      }
      return newAsset;
    });
  });

  readonly assetsCount = computed<number>(() => this.storedAssets().length);

  readonly totalAllocation = computed<number>(() => {
    const assets: PortfolioAsset[] = this.storedAssets();
    return assets.reduce((sum, asset) => sum + (asset.targetPercent ?? 0), 0);
  });

  readonly totalValue = computed<number>(() => {
    const wsAssets: PortfolioAsset[] = this.wsAssetsData();

    return wsAssets.reduce((sum, asset) => {
      const category = asset.instrument?.category;
      const quantity = asset.quantity ?? 0;

      if (!isFinancialInstrumentCategoryGuard(category)) {
        console.error(`Unknown category`, category);
        return sum;
      }

      return sum + asset.instrument.price * quantity;
    }, 0);
  });

  readonly dailyChange = computed<{ rubles: number; percent: number }>(() => {
    const assets: PortfolioAsset[] = this.storedAssets();
    const wsAssets: SourceInstrumentsDataByCategory | undefined = this.wsSourceData();

    let totalCurrentValue = 0;
    let totalDailyChangeRub = 0;

    assets.forEach(asset => {
      const wsAsset: Instrument | undefined = this.getWsAsset(asset, wsAssets);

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

  readonly diversificationScore = computed<number>(() => {
    const assets = this.storedAssets();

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

  private getWsAsset(asset: PortfolioAsset, sourceData?: SourceInstrumentsDataByCategory): Instrument | undefined {
    const wsSourceData: SourceInstrumentsDataByCategory | undefined = sourceData ?? this.wsSourceData();

    if (!wsSourceData) {
      return undefined;
    }
    const category: EFinancialInstrumentCategories = asset.instrument.category;
    if (isFinancialInstrumentCategoryGuard(category)) {
      const instrumentsByCategory = wsSourceData?.[category];
      if (!!instrumentsByCategory) {
        const foundInstrument = instrumentsByCategory
          .find((instr: Instrument) => {
            return instr.symbol === asset.instrument?.symbol;
          });

        if (foundInstrument) {
          return {
            ...foundInstrument,
            category
          }
        }
      } else {
        return undefined;
      }
    } else {
      console.error('Unknown category', category);
    }
    console.error(`Can't find wsAsset in source WS data for asset: ${asset} source data: `);
    console.dir(sourceData);
    return undefined;
  }

  readonly bestPerformer: Signal<PortfolioAsset | null> = computed(() => {
    const assets = this.storedAssets();

    if (assets.length === 0) return null;

    let bestAsset: PortfolioAsset | null = null;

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
          instrument: {
            ...asset.instrument,
            ...wsAsset
          },
          quantity: asset.quantity,
          targetPercent: asset.targetPercent,
          purchasePrice: asset.purchasePrice,
        };
      }
    });

    return bestAsset;
  });
}
