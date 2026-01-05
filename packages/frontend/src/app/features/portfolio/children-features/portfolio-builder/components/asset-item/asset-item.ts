import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, computed, input, InputSignal, output } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { Instrument } from '../../../../../../core/models/financial-instrument';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { InstrumentsAutocompleteComponent } from '../instruments-autocomplete/instruments-autocomplete';
import { AssetFormGroup } from '../../services/portfolio-form-factory/portfolio-form-factory';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-asset-item',
  imports: [
    InstrumentsAutocompleteComponent,

    ReactiveFormsModule,
    CurrencyPipe,
    PercentPipe,

    MatChipsModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatError,
  ],
  templateUrl: './asset-item.html',
  styleUrl: './asset-item.scss',
})
export class AssetItemComponent {

  assetGroup: InputSignal<AssetFormGroup> = input.required<AssetFormGroup>();
  index: InputSignal<number> = input.required<number>();
  assetActualInfo: InputSignal<Instrument> = input.required<Instrument>();

  assetRemoved = output<void>();

  // getAssetInfo(index: number): Instrument | null {
  //   const symbol = this.assetsArray().at(index).get('symbol')?.value;
  //   return MOCK_INSTRUMENTS.find(instr => instr.symbol === symbol) || null;
  // }

  removeAsset(): void {
    this.assetRemoved.emit();
  }

  readonly hasErrors = computed(() => {
    const assetGroup = this.assetGroup();
    return assetGroup.invalid && (assetGroup.dirty || assetGroup.touched);
  })

}
