import { AsyncPipe, CommonModule, DecimalPipe } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { FormArray, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatError, MatFormFieldModule, MatHint, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { PortfolioSummaryComponent } from '../../components/portfolio-summary/portfolio-summary';
import { AssetFormGroup } from '../../services/portfolio-form-factory/portfolio-form-factory';
import { Instrument } from '../../../../../../core/models/financial-instrument';
import { AssetItemComponent } from '../../components/asset-item/asset-item';
import { PortfolioBuilderStoreService } from '../../services/portfolio-builder-store/portfolio-builder-store';
import { SpinnerComponent } from '../../../../../../lib/ui/spinner/spinner';
import { TranslocoPipe } from '@ngneat/transloco';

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
  ],
  templateUrl: './portfoilo-builder.html',
  styleUrl: './portfoilo-builder.scss',
  changeDetection: ChangeDetectionStrategy.Default,
})
export class PortfolioBuilderComponent {

  private readonly builderStore = inject(PortfolioBuilderStoreService)

  protected readonly isFormLoaded = this.builderStore.isFormLoaded;

  protected readonly portfolioForm = this.builderStore.portfolioForm;

  // ========== GETTERS ==========
  get assets(): FormArray<AssetFormGroup> {
    return this.portfolioForm().controls.assets;
  }

  get typedAssetControls(): AssetFormGroup[] {
    return this.assets.controls as AssetFormGroup[];
  }

  protected onAssetRemoved(index: number): void {
    this.assets.removeAt(index);
  }

  protected getAssetInfo(i: number): Instrument {
    const symbol = this.assets.at(i).controls.symbol?.value;
    return this.builderStore.getAssetInfo(symbol);
  }

  // ========== FORM ACTIONS ==========
  protected onSubmit(): void {
    if (this.portfolioForm().invalid) {
      // this.markAllAsTouched();
      return;
    }

    const formValue = this.portfolioForm().value;
    console.log('Portfolio submitted:', formValue);

    // Здесь будет HTTP запрос на сохранение
    alert(`Portfolio "${formValue.name}" created successfully!`);

    // Сброс формы после успешного сохранения
    this.resetForm();
  }

  protected savePortfolio(): void {
    const formData = this.portfolioForm().value;
    localStorage.setItem('portfolio_draft', JSON.stringify(formData));

    // this.markAllAsTouched();
  }

  protected addAsset(): void {
    this.builderStore.addAsset();
  }

  protected resetForm(): void {
    this.builderStore.resetForm();
  }
}
