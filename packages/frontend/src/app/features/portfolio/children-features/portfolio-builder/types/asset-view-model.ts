import { EMarkets } from '@core/models/financial-instrument';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { InstrumentRef } from '@features/portfolio/types/types';

export type AssetViewModel = {
  asset: AssetFormGroup;
  index: number;
  category: EMarkets | undefined;
}

export type PortfolioBuilderForm = FormGroup<{
  name: FormControl<string>;
  description: FormControl<string>;
  assets: FormArray<AssetFormGroup>;
}>;

export type AssetFormGroup = FormGroup<{
  instrument: NonNullable<FormControl<InstrumentRef>>;
  quantity: NonNullable<FormControl<number>>;
  targetPercent: NonNullable<FormControl<number>>;
  purchasePrice: NonNullable<FormControl<number>>;
}>;
