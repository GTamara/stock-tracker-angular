import { EMarkets } from '@core/models/financial-instrument';

export type InstrumentDescriptor = {
  category: EMarkets;
  symbol: string;
};

export type DeleteSymbolResponse = {
  success: boolean;
  message?: string;
  deletedSymbolDescriptor: InstrumentDescriptor;
};
