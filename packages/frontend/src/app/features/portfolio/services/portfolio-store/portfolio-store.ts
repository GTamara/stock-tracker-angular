import { inject, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { MOCK_INSTRUMENTS } from '../../types/mock-data';
import { Instrument } from '../../../../core/models/financial-instrument';
import { Portfolio } from '../../types/types';
import { PortfolioApiService } from '../portfolio-api/portfolio-api';
import { catchError, EMPTY, Observable, switchMap, tap } from 'rxjs';
import { ToastService } from '../../../../core/toast/toast.service';

type PortfolioState = {
  portfolio: Portfolio | null;
  instruments: Instrument[];
  isLoading: boolean;
  error: string | null;
  createdAt?: number;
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
  private readonly toastService = inject(ToastService);

  constructor() {
    super(defaultState);
  }

  readonly getPortfolio = this.effect<void>((trigger$) => trigger$.pipe(
    tap(() => this.patchState({
      isLoading: true,
      error: null,
    })),
    switchMap(() => {
      return this.apiService.getPortfolio().pipe(
        tap((response) => {
          this.patchState({
            isLoading: false,
            error: response.error,
          });
          this.updatePortfolio(response.portfolio);
        }),
        catchError((e) => {
          console.error(e.message);
          this.patchState({ error: e.message });
          return EMPTY;
        }),
      );
    }),
  ));

  readonly updatePortfolio = this.updater((state, portfolio: Portfolio) => {
    return {
      ...state,
      portfolio: portfolio,
    };
  });

  readonly savePortfolio = this.effect<Portfolio>((portfolio$) => {
    return portfolio$.pipe(
      switchMap((portfolio) => {
        return this.apiService.savePortfolio(portfolio).pipe(
          catchError((e) => {
            console.error(e.message);
            this.toastService.showError(e.message);
            this.patchState({ error: e.message });
            return EMPTY;
          })
        );
      }),
      tap(response => {
        this.updatePortfolio(response.portfolio);
        this.toastService.showSuccess('Portfolio saved!');
      }),
    );
  });

  readonly portfolioSelector: Observable<Portfolio | null> = this.select((state) => state.portfolio);
  readonly hasPortfolio: Observable<boolean> = this.select(state => !!state.portfolio);

}
