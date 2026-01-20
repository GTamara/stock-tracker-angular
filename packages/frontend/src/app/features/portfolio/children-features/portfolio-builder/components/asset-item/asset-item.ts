import { Component, computed, input, InputSignal, OnInit, output } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { InstrumentsAutocompleteComponent } from '../instruments-autocomplete/instruments-autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltip } from "@angular/material/tooltip";
import { EMarkets } from '@core/models/financial-instrument';
import { JsonPipe } from '@angular/common';
import { AssetFormGroup } from '../../types/asset-view-model';

@Component({
  selector: 'app-asset-item',
  imports: [
    InstrumentsAutocompleteComponent,

    ReactiveFormsModule,
    JsonPipe,

    MatChipsModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatError,
    MatTooltip
],
  templateUrl: './asset-item.html',
  styleUrl: './asset-item.scss',
})
export class AssetItemComponent implements OnInit {

  assetGroup: InputSignal<AssetFormGroup> = input.required<AssetFormGroup>();
  index: InputSignal<number> = input.required<number>();
  instrumentCategory = input<EMarkets>();

  protected readonly humanReadableCategory = computed(() => this.instrumentCategory());

  assetRemoved = output<void>();

  removeAsset(): void {
    this.assetRemoved.emit();
  }

  readonly hasErrors = computed(() => {
    const assetGroup = this.assetGroup();
    return assetGroup.invalid && (assetGroup.dirty || assetGroup.touched);
  })

  ngOnInit() {
    console.log('AssetItemComponent initialized');
    console.log('assetGroup:', this.assetGroup());
    console.log('Is FormGroup?', this.assetGroup() instanceof FormGroup);

    if (!this.assetGroup()) {
      console.error('assetGroup is undefined!');
    }
  }
}
