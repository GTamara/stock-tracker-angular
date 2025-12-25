import { EFinancialInstrumentCategories } from '../../../core/models/financial-instrument'

export type InstrumentDescriptor = {
  category: EFinancialInstrumentCategories,
  symbol: string
}

export type DeleteSymbolResponse = {
  success: boolean;
  message?: string;
  deletedSymbolDescriptor: InstrumentDescriptor;
}
