import { FinancialInstrument } from '../../../core/models/financial-instrument';

export type SortDirection = 'asc' | 'desc' | 'none';

export type SortCode = keyof FinancialInstrument;

export interface SortState {
  field: SortField;
  direction: SortDirection;
}

export interface SortField {
  title: string;
  code: keyof FinancialInstrument;
}
