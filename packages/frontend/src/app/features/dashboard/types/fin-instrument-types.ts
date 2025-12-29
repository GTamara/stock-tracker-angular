import { Instrument } from '../../../core/models/financial-instrument';

export type SortDirection = 'asc' | 'desc' | 'none';

export type SortCode = keyof Instrument;

export interface SortState {
  field: SortField;
  direction: SortDirection;
}

export interface SortField {
  title: string;
  code: keyof Instrument;
}
