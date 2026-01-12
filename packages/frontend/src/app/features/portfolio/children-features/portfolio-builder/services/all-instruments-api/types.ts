import { EFinancialInstrumentCategories } from '../../../../../../core/models/financial-instrument';

export type InstrumentAutocompleteItem = {
  name: string;
  symbol: string;
}

export type InstrumentsByCategories = {
  [key in EFinancialInstrumentCategories]: InstrumentAutocompleteItem[]
}
