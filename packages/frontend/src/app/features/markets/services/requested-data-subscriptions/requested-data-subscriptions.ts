import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { EFinancialInstrumentCategories, isFinancialInstrumentCategoryGuard } from '../../../../core/models/financial-instrument';
import { RequestedDataSubscriptionState } from '../../types';
import { mergeCollectionsToSet } from '../../../../core/utils/helper-functions/merge-collections';

@Injectable({
  providedIn: 'root',
})
export class RequestedDataSubscriptionService {


  readonly requestedDataSubj = new BehaviorSubject<RequestedDataSubscriptionState>({
    categories: new Set<EFinancialInstrumentCategories>(),
    // Категория → Символы
    symbols: new Map<EFinancialInstrumentCategories, Set<string>>(),
  });

  getState (): RequestedDataSubscriptionState {
    return this.requestedDataSubj.value;
  }

  getRequestedCategories (): Set<EFinancialInstrumentCategories> {
    return this.requestedDataSubj.value.categories;
  }

  getRequestedSymbols (): Map<EFinancialInstrumentCategories, Set<string>> {
    return this.requestedDataSubj.value.symbols;
  }

  setRequestedCategories (
    categories: Set<EFinancialInstrumentCategories> | EFinancialInstrumentCategories[]
  ): void {
    const currentRequestedData = this.requestedDataSubj.value;
    const newRequestedCategories = mergeCollectionsToSet(
      currentRequestedData.categories,
      categories
    );
    this.requestedDataSubj.next({
      ...currentRequestedData,
      categories: newRequestedCategories}
    );
  }

  setRequestedSymbols (newSymbols: Map<EFinancialInstrumentCategories, Set<string>>): void {

    if (!newSymbols || newSymbols.size === 0) {
      console.error('Empty requested symbols has passed to RequestedDataSubscriptionService');
      return;
    }

    const currentRequestedData = this.requestedDataSubj.value;
    const resultSymbolsMap = new Map(currentRequestedData.symbols);

    for (const [category, symbolsSet] of newSymbols) {

      if (!isFinancialInstrumentCategoryGuard(category)) {
        console.error(`Invalid category: ${category}`);
        continue;
      }
      const currentSymbols = resultSymbolsMap.get(category) ?? new Set<string>();
      if (currentSymbols) {
        resultSymbolsMap.set(category, mergeCollectionsToSet(currentSymbols, symbolsSet));
      }
    }
    this.requestedDataSubj.next({
      ...currentRequestedData,
      symbols: resultSymbolsMap
    });
  }

  clear(): void {
    this.requestedDataSubj.next({
      categories: new Set(),
      symbols: new Map()
    });
  }
}
