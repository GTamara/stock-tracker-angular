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
import { EMarkets } from '@core/models/financial-instrument';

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

  readonly internalControl = new FormControl<InstrumentAutocompleteItem | string | null>(
    null,
    { validators: [Validators.required] }
  );

  readonly allSourceData: Signal<InstrumentsByCategories> = this.dataService.allInstrumentsData;
  readonly allData = computed(() => {
    const sourceData = this.allSourceData();
    const entries: Array<[string, InstrumentAutocompleteItem[]]> = Object.entries(sourceData);
    return entries.map(([category, instruments]) => ([
      category,
      instruments.map(i => ({ ...i, category })),
    ]));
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
    const data = this.allSourceData();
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

  onInput(event: Event): void {
    console.log('Input:', event)
    const inputEvent = event as InputEvent;
    const target = inputEvent.target as HTMLInputElement;
    const inputValue = target.value;
    const foundInstrument = this.findInstrumentByInput(inputValue);
    this.internalControl.setValue(foundInstrument);

    if (!inputValue.trim()) {
      this.onChange(null);
    }
  }


  private findInstrumentByInput(inputValue: string): InstrumentAutocompleteItem | null {
    if (!inputValue.trim()) return null;

    // Ищем инструмент по символу или имени
    const allData = this.allSourceData();
    for (const category in allData) {
      const instrument = allData[category as EMarkets].find(
        item => item.symbol.toLowerCase() === inputValue.toLowerCase().trim() ||
          item.name.toLowerCase() === inputValue.toLowerCase().trim()
      );
      if (instrument) {
        return { ...instrument, category: category as EMarkets };
      }
    }
    return null;
  }

  displayFn(instrument: InstrumentAutocompleteItem): string {
    if (!instrument) return '';

    if (typeof instrument === 'string') {
      return instrument; // Просто возвращаем введенный текст
    }

    return `${instrument.symbol} - ${instrument.name}`;
  }

  // Для связи с родительской формой
  private onChange = (_: InstrumentAutocompleteItem | null) => { };
  onTouched = () => { };

  writeValue(value: InstrumentAutocompleteItem): void {
    this.internalControl.setValue(value, { emitEvent: false });
  }

  registerOnChange(fn: (value: InstrumentAutocompleteItem | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    isDisabled ? this.internalControl.disable() : this.internalControl.enable();
  }
}

