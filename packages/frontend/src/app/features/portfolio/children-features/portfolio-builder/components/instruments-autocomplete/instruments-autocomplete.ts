import { AsyncPipe } from '@angular/common';
import { Component, computed, forwardRef, inject, input, Signal } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { map, startWith } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { AllInstrumentsDataService } from '../../services/all-instruments-data/all-instruments-data';
import { InstrumentAutocompleteItem, InstrumentsByCategories } from '../../services/all-instruments-api/types';

@Component({
  selector: 'app-instruments-autocomplete',
  imports: [
    ReactiveFormsModule,
    AsyncPipe,

    MatFormFieldModule,
    MatAutocompleteModule,
    MatInputModule,
    MatIconModule,
  ],
  templateUrl: './instruments-autocomplete.html',
  styleUrl: './instruments-autocomplete.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InstrumentsAutocompleteComponent),
      multi: true
    },
  ],
})
export class InstrumentsAutocompleteComponent implements ControlValueAccessor {

  hasRequiredError = input<boolean>(false);

  private readonly dataService = inject(AllInstrumentsDataService);

  readonly internalControl = new FormControl<InstrumentAutocompleteItem | null>(
    null,
    { validators: [Validators.required] }
  );

  readonly allSourceData: Signal<InstrumentsByCategories> = this.dataService.allInstrumentsData;
  readonly allData = computed(() => {
    const sourceData = this.allSourceData();
    const entries: Array<[string, InstrumentAutocompleteItem[]]> = Object.entries(sourceData);
    return entries.map(([category, instruments]) => ({
      category,
      instruments: instruments.map(i => ({ ...i, category })),
    }));
  });

  filteredOptions$ = this.internalControl.valueChanges.pipe(
    startWith(''),
    map((search) => {
      const searchString = typeof search === 'string'
        ? search
        : search?.symbol || '';

      return this.filterInstruments(searchString);
    })
  );

  private filterInstruments(value: string): Array<[string, InstrumentAutocompleteItem[]]> {
    const filterValue = value.toLowerCase().trim();
    const data: InstrumentsByCategories = this.allSourceData();
    const entries: Array<[string, InstrumentAutocompleteItem[]]> = Object.entries(data);
    const filteredEntries: Array<[string, InstrumentAutocompleteItem[]]> = entries
      .map(([category, instruments]) => {
        if (category.toLowerCase().startsWith(filterValue)) {
          return [category, instruments];
        }

        const filteredInstruments = instruments.filter(i =>

          i.symbol.toLowerCase().startsWith(filterValue) ||
          i.name.toLowerCase().startsWith(filterValue)
        );

        if (filteredInstruments.length > 0) {
          return [category, filteredInstruments];
        } else return undefined;

      })
      .filter((item): item is [string, InstrumentAutocompleteItem[]] => !!item);

    return filteredEntries;
  }

  onOptionSelected(evt: MatAutocompleteSelectedEvent): void {
    const instrument: InstrumentAutocompleteItem = evt.option.value;
    this.internalControl.setValue(instrument);
    this.onChange(instrument); // Отправляем объект родителю
  }

  onInput(event: any): void {
    const inputValue = event.target.value;
    this.internalControl.setValue(inputValue);

    if (!inputValue.trim()) {
      this.onChange(null);
    }
  }

  displayFn(instrument: InstrumentAutocompleteItem): string {
    if (!instrument) return '';

    if (typeof instrument === 'string') {
      return instrument; // Просто возвращаем введенный текст
    }

    return `${instrument.symbol} - ${instrument.name}`;
  }

  // Для связи с родительской формой
  private onChange = (value: InstrumentAutocompleteItem | null) => { };
  onTouched = () => {};

  writeValue(value: InstrumentAutocompleteItem): void {
    this.internalControl.setValue(value, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    isDisabled ? this.internalControl.disable() : this.internalControl.enable();
  }
}

