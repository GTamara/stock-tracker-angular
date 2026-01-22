import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy, Signal, computed, OnInit } from '@angular/core';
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
import { AssetItemComponent } from '../../components/asset-item/asset-item';
import { PortfolioBuilderDataService } from '../../services/portfolio-builder-data/portfolio-builder-data';
import { TranslocoPipe } from '@ngneat/transloco';
import { FormPortfolio, InstrumentRef, Portfolio, StaticAsset } from '../../../../types/types';
import { MatDividerModule } from '@angular/material/divider';
import { AllInstrumentsApiService } from '../../services/all-instruments-api/all-instruments-api';
import { AllInstrumentsDataService } from '../../services/all-instruments-data/all-instruments-data';
import { SpinnerComponent } from '@lib/ui/spinner/spinner';
import { EMarkets } from '@core/models/financial-instrument';
import { AssetFormGroup, AssetViewModel, PortfolioBuilderForm } from '../../types/asset-view-model';
import { DEFAULT_PORTFOLIO } from '@features/portfolio/types/defaulit-portfolio-data';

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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioBuilderComponent implements OnInit {

  private readonly dataService = inject(PortfolioBuilderDataService);

  protected readonly isFormLoaded: Signal<boolean> = this.dataService.isFormLoaded;
  protected readonly portfolioForm: PortfolioBuilderForm = this.dataService.portfolioForm;

  protected readonly totalAllocation: Signal<number> = this.dataService.totalAllocation;

  protected readonly assetViewModels: Signal<AssetViewModel[]> = this.dataService.assetViewModels;

  protected onAssetRemoved(index: number): void {
    this.portfolioForm.controls.assets.removeAt(index);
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
    const assets = (formData.assets ?? []).map((asset: Partial<StaticAsset>, index) => {
      return {
        instrument: {
          category: this.dataService.getAssetCategory(index) as EMarkets,
          symbol: asset.instrument?.symbol ?? '',
          name: asset.instrument?.name ?? '',
        },
        quantity: asset.quantity ?? 0,
        targetPercent: asset.targetPercent ?? 0,
        purchasePrice: asset.purchasePrice ?? 0,
      };
    });
    const payload: FormPortfolio = {
      name: formData.name ?? DEFAULT_PORTFOLIO.name,
      description: formData.description ?? DEFAULT_PORTFOLIO.description,
      assets: assets ?? DEFAULT_PORTFOLIO.assets,
    }
    this.dataService.savePortfolio(payload);
  }

  protected savePortfolioAsDraft(): void {
    const formData = this.portfolioForm.value;
    localStorage.setItem('portfolio_draft', JSON.stringify(formData));
  }

  protected addAsset(): void {
    this.dataService.addAsset();
  }

  protected resetForm(): void {
    this.dataService.fillPortfolioFormWithStoredData();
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

  trackByAsset(assetGroup: AssetFormGroup, index: number): string {
    return assetGroup.controls?.instrument.value?.symbol + index;
  }

  ngOnInit(): void {

  }
}
