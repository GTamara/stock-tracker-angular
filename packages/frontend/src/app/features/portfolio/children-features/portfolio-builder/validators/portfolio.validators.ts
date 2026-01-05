import { AbstractControl, ValidationErrors } from '@angular/forms';
import { PortfolioAsset } from '../../../types/types';

export const validateAssets = (control: AbstractControl): ValidationErrors | null => {
  const assets = control.value as PortfolioAsset[];
  if (!assets || assets.length === 0) {
    return { noAssets: true };
  }
  return null;
}

// ВАЛИДАТОР НА ВСЮ ФОРМУ: Проверка суммы процентов
export const validatePortfolioAllocation = (control: AbstractControl): ValidationErrors | null => {
  const assets = control.get('assets')?.value as PortfolioAsset[];
  if (!assets || assets.length === 0) return null;

  const totalPercent = assets.reduce((sum, asset) =>
    sum + (asset.targetPercent || 0), 0
  );

  // Допускаем небольшую погрешность из-за округления
  if (Math.abs(totalPercent - 100) > 0.01) {
    return {
      allocationSum: true,
      currentTotal: totalPercent
    };
  }

  return null;
}

// ВАЛИДАТОР НА ВСЮ ФОРМУ: Проверка диверсификации
export const validateDiversification = (control: AbstractControl): ValidationErrors | null => {
  const assets = control.get('assets')?.value as PortfolioAsset[];
  if (!assets) return null;

  if (assets.length < 3) {
    return { insufficientDiversification: true };
  }

  return null;
}

  // ВАЛИДАТОР НА ВСЮ ФОРМУ: Проверка на концентрацию
export const validateOverConcentration = (control: AbstractControl): ValidationErrors | null => {
    const assets = control.get('assets')?.value as PortfolioAsset[];
    if (!assets) return null;

    const hasOverConcentration = assets.some(asset =>
      (asset.targetPercent || 0) > 50
    );

    return hasOverConcentration ? { overConcentration: true } : null;
  }
