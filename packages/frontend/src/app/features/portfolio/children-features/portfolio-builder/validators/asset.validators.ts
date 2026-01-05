import { AbstractControl, ValidationErrors } from '@angular/forms';
import { MOCK_INSTRUMENTS } from '../../../types/mock-data';

export const validateSymbolExists = (control: AbstractControl): ValidationErrors | null => {
    const symbol = control.value;
    if (!symbol) return null;

    const exists = MOCK_INSTRUMENTS.some(instr => instr.symbol === symbol);
    return exists ? null : { symbolNotFound: true };
  }
