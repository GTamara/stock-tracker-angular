import { EMarkets } from '@core/models/financial-instrument';

export type InstrumentAutocompleteItem = {
  name: string;
  symbol: string;
  category: EMarkets;
};

export type InstrumentsByCategories = {
  [key in EMarkets]: InstrumentAutocompleteItem[];
};
