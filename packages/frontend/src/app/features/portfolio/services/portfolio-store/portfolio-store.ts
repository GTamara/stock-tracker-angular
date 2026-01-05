import { inject, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { MOCK_INSTRUMENTS } from '../../types/mock-data';
import { Instrument } from '../../../../core/models/financial-instrument';
import { Portfolio } from '../../types/types';
import { PortfolioApiService } from '../portfolio-api/portfolio-api';
import { catchError, EMPTY, switchMap, tap } from 'rxjs';

type PortfolioState = {
  portfolio: Portfolio | null;
  instruments: Instrument[];
  isLoading: boolean;
  error: string | null;
};

const defaultState = {
  portfolio: null,
  instruments: MOCK_INSTRUMENTS,
  isLoading: false,
  error: null,
};

@Injectable()
export class PortfolioStoreService extends ComponentStore<PortfolioState> {

  private readonly apiService = inject(PortfolioApiService);

  constructor() {
    super(defaultState);
  }

  readonly getPortfolio = this.effect<void>((trigger$) => trigger$.pipe(
    tap(() => {
      this.patchState({ isLoading: true });
      this.patchState({ error: null });
    }),
    switchMap(() => {
      return this.apiService.getPortfolio().pipe(
        tap((portfolio) => {
          this.patchState({ portfolio });
          this.patchState({ isLoading: false })
          }),
        catchError((e) => {
          console.error(e.message);
          this.patchState({ error: e.message });
          return EMPTY;
        }),
      );
    }),
  ));

  readonly portfolioSelector = this.select((state) => state.portfolio);
  readonly hasPortfolio = this.select(state => !!state.portfolio);

}
