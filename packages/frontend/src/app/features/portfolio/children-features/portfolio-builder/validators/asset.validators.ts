import { AbstractControl, ValidationErrors } from '@angular/forms';

export const validateSymbolExists = (control: AbstractControl): ValidationErrors | null => {
  const symbol = control.value;
  if (!symbol) return null;

  const exists = true; // TODO: Check if symbol exists
  return exists ? null : { symbolNotFound: true };
}
