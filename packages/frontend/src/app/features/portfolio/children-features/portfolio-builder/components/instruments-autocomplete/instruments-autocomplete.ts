import { AsyncPipe } from '@angular/common';
import { Component, forwardRef, input, output } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { map, Observable, of, startWith, tap } from 'rxjs';
import { Instrument } from '../../../../../../core/models/financial-instrument';
import { MOCK_INSTRUMENTS } from '../../../../types/mock-data';
import { MatIconModule } from '@angular/material/icon';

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
    }
  ],
})
export class InstrumentsAutocompleteComponent implements ControlValueAccessor {

  hasRequiredError = input<boolean>(false);

  readonly internalControl = new FormControl<string>('');

  filteredOptions$: Observable<Instrument[]> = this.internalControl.valueChanges.pipe(
    tap(search => console.log('🔍 valueChanges emitted:', search)),
    startWith(''),
    map((search) => {
      if (!search) return [];
      return this.filterInstruments(search);
    })
  );

  private filterInstruments(value: string): Instrument[] {
    const filterValue = value.toLowerCase();
    console.log('Filtering for:', value);
  console.log('Available instruments:', MOCK_INSTRUMENTS);
    return MOCK_INSTRUMENTS.filter(i =>
      i.symbol.toLowerCase().includes(filterValue) ||
      i.name.toLowerCase().includes(filterValue)
    ).slice(0, 10); // Ограничиваем 10 результатами
  }

  onOptionSelected(evt: MatAutocompleteSelectedEvent): void {
    const symbol: string = evt.option.value;
    this.onChange(symbol);
    console.log('evt.option', evt.option)
  }

  onInput(event: any): void {
    this.internalControl.setValue(event.target.value);
    this.onChange(event.target.value);
  }

  displayFn(symbol: string): string {
    if (!symbol) return '';
    const instrument = MOCK_INSTRUMENTS.find(i => i.symbol === symbol);
    return instrument ? `${instrument.symbol} - ${instrument.name}` : symbol;
  }

  // Для связи с родительской формой
  private onChange = (value: string) => { };
  private onTouched = () => { };

  writeValue(value: string): void {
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

