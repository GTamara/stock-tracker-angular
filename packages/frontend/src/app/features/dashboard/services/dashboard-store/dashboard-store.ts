import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { FinancialInstrument } from '../../../../ui/types/fin-instrument-types';

interface State {
  stocks: {
    data: FinancialInstrument[];
    isLoading: boolean;
  };
  commodities: {
    data: FinancialInstrument[];
    isLoading: boolean;
  };
  currencies: {
    data: FinancialInstrument[];
    isLoading: boolean;
  };
}

const defaultState: State = {
  stocks: {
    data: [],
    isLoading: false,
  },
  commodities: {
    data: [],
    isLoading: false,
  },
  currencies: {
    data: [],
    isLoading: false,
  },
};

@Injectable({
  providedIn: 'root',
})
export class DashboardStoreService extends ComponentStore<State> {

  constructor() {
    super(defaultState);
  }

  // readonly connectToAllFeeds = this.effect(() => {});

  // readonly loadStocks = this.effect(/* Загрузка акций */);
  // readonly loadCommodities = this.effect(/* Загрузка сырья */);
  // readonly loadCurrencies = this.effect(/* Загрузка валют */);
}
