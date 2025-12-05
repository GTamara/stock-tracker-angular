export interface FinancialInstrument {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number; // Добавляем объем для сортировки
  unit?: string;
  yield?: number;
  maturity?: string;
}
