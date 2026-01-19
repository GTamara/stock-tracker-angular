import { AbstractControl, ValidationErrors } from '@angular/forms';
import { InstrumentAutocompleteItem } from '../services/all-instruments-api/types';

export const validateSymbolExists = (control: AbstractControl): ValidationErrors | null => {
  const symbol = control.value;
  if (!symbol) return null;

  const exists = true; // TODO: Check if symbol exists
  return exists ? null : { symbolNotFound: true };
}

export const symbolRequiredValidator = (control: AbstractControl): ValidationErrors | null => {
  const value = control.value as InstrumentAutocompleteItem;

  if (!value) {
    return { 'symbolRequired': true };
  }

  if (!value.symbol || value.symbol.trim() === '' || !value.name || value.name.trim() === '') {
    console.log('!!value', value.symbol)
    return { required: true };
  }

  return null;
}
