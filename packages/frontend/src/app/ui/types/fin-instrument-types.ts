export interface FinancialInstrument {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number; // Добавляем объем для сортировки
  unit?: string;
}

export type SortDirection = 'asc' | 'desc' | 'none';

export type SortCode = keyof FinancialInstrument;

export type SortState = {
  field: SortField;
  direction: SortDirection;
};

export type SortField = {
  title: string;
  code: keyof FinancialInstrument;
}
