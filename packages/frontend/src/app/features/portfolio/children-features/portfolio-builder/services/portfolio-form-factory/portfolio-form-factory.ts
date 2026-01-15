import { inject, Injectable } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Portfolio, PortfolioAsset } from '../../../../types/types';
import * as PortfolioValidators from '../../validators/portfolio.validators';
import * as AssetValidators from '../../validators/asset.validators';
import { Instrument } from '@core/models/financial-instrument';

export type PortfolioBuilderForm = FormGroup<{
  name: FormControl<string>;
  description: FormControl<string>;
  assets: FormArray<AssetFormGroup>;
}>;

export type AssetFormGroup = FormGroup<{
  instrument: NonNullable<FormControl<Instrument>>;
  quantity: NonNullable<FormControl<number>>;
  targetPercent: NonNullable<FormControl<number>>;
  purchasePrice: NonNullable<FormControl<number>>;
}>;
@Injectable()
export class PortfolioFormFactory {

  private readonly fb = inject(FormBuilder);

  createPortfolioBuilderForm(portfolio: Portfolio): PortfolioBuilderForm {
    const form: PortfolioBuilderForm = this.fb.group({
      name: this.fb.nonNullable.control<string>(
        portfolio.name,
        [Validators.required, Validators.maxLength(50)],
      ),
      description: this.fb.nonNullable.control<string>(portfolio.description),
      assets: this.fb.nonNullable.array<AssetFormGroup>(
        [],
        { validators: [PortfolioValidators.validateAssets] }
      ),
    });
    this.clearAssetsArray(form);

    const assetsFormArray = form.controls.assets;
    portfolio.assets.forEach((asset) => {
      this.addAsset(assetsFormArray, asset);
    });
    this.setPortfolioBuilderFormValidators(form);
    return form;
  }

  addAsset(assetsFormArray: FormArray, asset: PortfolioAsset): void {
    assetsFormArray.push(this.createAssetGroup(asset));
  }

  private setPortfolioBuilderFormValidators(form: PortfolioBuilderForm): void {
    form.setValidators([
      PortfolioValidators.validatePortfolioAllocation,
      PortfolioValidators.validateOverConcentration,
      PortfolioValidators.validateDiversification,
    ])
  }

  private clearAssetsArray(form: PortfolioBuilderForm): void {
    form.controls.assets.clear();
  }

  private createAssetGroup(asset: PortfolioAsset): AssetFormGroup {
    return this.fb.nonNullable.group({
      instrument: this.fb.nonNullable.control<Instrument>(asset.instrument, [
        Validators.required,
        AssetValidators.validateSymbolExists
      ]),
      quantity: this.fb.nonNullable.control<number>(asset.quantity, [
        Validators.required,
        Validators.min(1),
        Validators.max(1000000)
      ]),
      targetPercent: this.fb.nonNullable.control<number>(asset.targetPercent, [
        Validators.required,
        Validators.min(0.1),
        Validators.max(100)
      ]),
      purchasePrice: this.fb.nonNullable.control<number>(asset.purchasePrice, [
        Validators.required,
        Validators.min(0)
      ]),
    });
  }
}
