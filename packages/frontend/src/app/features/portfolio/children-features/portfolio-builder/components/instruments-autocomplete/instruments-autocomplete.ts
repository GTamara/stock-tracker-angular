import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, forwardRef, inject, input, Signal } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALIDATORS, NG_VALUE_ACCESSOR, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { map, startWith, tap } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { AllInstrumentsDataService } from '../../services/all-instruments-data/all-instruments-data';
import { InstrumentAutocompleteItem, InstrumentsByCategories } from '../../services/all-instruments-api/types';

@Component({
  selector: 'app-instruments-autocomplete',
  imports: [
    ReactiveFormsModule,
    AsyncPipe,
    JsonPipe,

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

  readonly internalControl = new FormControl<InstrumentAutocompleteItem | null>(null);

  readonly allInstrumentsData: Signal<InstrumentsByCategories> = this.dataService.allInstrumentsData;

  // filteredOptions$ = this.internalControl.valueChanges.pipe(
  //   tap((x) => console.log('TAP', x)),
  //   startWith(''),
  //   map((search) => {
  //     if (!search) return [];
  //     if (typeof search === 'string') {
  //       return this.filterInstruments(search);
  //     }
  //     return [];
  //   })
  // );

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
    const data: InstrumentsByCategories = this.allInstrumentsData() as InstrumentsByCategories;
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
        } else return undefined;;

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
    this.internalControl.setValue(event.target.value);
    this.onChange(event.target.value);
  }

  displayFn(instrument: InstrumentAutocompleteItem): string {
    console.log('instrument', instrument)
    if (!instrument) return '';
    return `${instrument.symbol} - ${instrument.name}`;
  }

  // Для связи с родительской формой
  private onChange = (value: InstrumentAutocompleteItem | null) => { };
  onTouched = () => {};

  writeValue(value: InstrumentAutocompleteItem): void {
    console.log('writeValue получает:', value);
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

