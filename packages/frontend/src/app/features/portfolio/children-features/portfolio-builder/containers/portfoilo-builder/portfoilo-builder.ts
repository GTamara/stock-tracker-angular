import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy, Signal, computed } from '@angular/core';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatError, MatFormFieldModule, MatHint, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { PortfolioSummaryComponent } from '../../components/portfolio-summary/portfolio-summary';
import { AssetFormGroup, PortfolioBuilderForm } from '../../services/portfolio-form-factory/portfolio-form-factory';
import { AssetItemComponent } from '../../components/asset-item/asset-item';
import { PortfolioBuilderDataService } from '../../services/portfolio-builder-data/portfolio-builder-data';
import { TranslocoPipe } from '@ngneat/transloco';
import { InstrumentRef, Portfolio, StaticAsset } from '../../../../types/types';
import { MatDividerModule } from '@angular/material/divider';
import { AllInstrumentsApiService } from '../../services/all-instruments-api/all-instruments-api';
import { AllInstrumentsDataService } from '../../services/all-instruments-data/all-instruments-data';
import { SpinnerComponent } from '@lib/ui/spinner/spinner';
import { EFinancialInstrumentCategories } from '@core/models/financial-instrument';

type FormAsset = Partial<{
    instrument: InstrumentRef | null;
    quantity: number;
    targetPercent: number;
    purchasePrice: number;
}>
@Component({
  selector: 'app-portfolio-builder',
  imports: [
    PortfolioSummaryComponent,
    AssetItemComponent,
    SpinnerComponent,

    CommonModule,
    ReactiveFormsModule,
    TranslocoPipe,

    MatCardModule,
    MatIconModule,
    MatHint,
    MatLabel,
    MatError,
    MatTooltipModule,
    MatChipsModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatInputModule,
    MatButtonModule,
    MatDividerModule,
  ],
  providers: [
    AllInstrumentsApiService,
    AllInstrumentsDataService,
  ],
  templateUrl: './portfoilo-builder.html',
  styleUrl: './portfoilo-builder.scss',
  changeDetection: ChangeDetectionStrategy.Default,
})
export class PortfolioBuilderComponent {

  private readonly builderStore = inject(PortfolioBuilderDataService);

  protected readonly isFormLoaded: Signal<boolean> = this.builderStore.isFormLoaded;
  protected readonly portfolioForm: PortfolioBuilderForm = this.builderStore.portfolioForm;
  protected readonly assetsFormChanges: Signal<Partial<StaticAsset>[]>
    = this.builderStore.assetsFormChanges;
  protected readonly totalAllocation: Signal<number> = this.builderStore.totalAllocation;

  // ========== GETTERS ==========
  get formAssets(): FormArray<AssetFormGroup> {
    return this.portfolioForm.controls.assets;
  }

  get typedFormAssetControls(): AssetFormGroup[] {
    return this.formAssets.controls as AssetFormGroup[];
  }

  protected readonly assetViewModels = computed(() => {
    const assets = this.typedFormAssetControls;

    return assets.map((asset, index) => ({
      asset,
      index,
      category: this.getAssetCategory(index),
    }))
  });

  protected onAssetRemoved(index: number): void {
    this.formAssets.removeAt(index);
  }

  protected getAssetCategory(i: number): EFinancialInstrumentCategories | undefined {
    return this.formAssets.at(i).controls.instrument?.value?.category;
  }

  // ========== FORM ACTIONS ==========
  protected onSubmit(): void {
    this.savePortfolio();
  }

  protected savePortfolio(): void {
    this.markAllAsTouched();

    if (this.portfolioForm.invalid) {
      return;
    }
    const formData = this.portfolioForm.value;
    this.builderStore.savePortfolio(formData as Portfolio);
  }

  protected savePortfolioAsDraft(): void {
    const formData = this.portfolioForm.value;
    localStorage.setItem('portfolio_draft', JSON.stringify(formData));
  }

  protected addAsset(): void {
    this.builderStore.addAsset();
  }

  protected resetForm(): void {
    this.builderStore.fillPortfolioFormWithStoredData();
  }

  markAllAsTouched(): void {
    const form = this.portfolioForm;

    Object.keys(form.controls).forEach(key => {
      const control = form.get(key);

      if (control instanceof FormArray) {
        control.controls.forEach(group => {
          Object.keys((group as FormGroup).controls).forEach(subKey => {
            group.get(subKey)?.markAsTouched();
          });
        });
      } else {
        control?.markAsTouched();
      }
    });
  }

  trackByAsset(assetGroup: AssetFormGroup): string {
    return assetGroup.controls.instrument.value?.symbol;
  }
}
