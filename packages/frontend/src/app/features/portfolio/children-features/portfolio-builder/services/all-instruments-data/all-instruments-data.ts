import { inject, Injectable, Signal } from '@angular/core';
import { AllInstrumentsApiService } from '../all-instruments-api/all-instruments-api';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, Observable, of, shareReplay } from 'rxjs';
import { InstrumentsByCategories } from '../all-instruments-api/types';

@Injectable({
  providedIn: 'root',
})
export class AllInstrumentsDataService {

  private readonly apiService = inject(AllInstrumentsApiService)

  private readonly allInstrumentsData$: Observable<InstrumentsByCategories> = this.apiService.getAllInstruments().pipe(
    shareReplay(1),
    catchError(() => {
      console.error('Failed to load all instruments data');
      return of({} as InstrumentsByCategories);
    })
  );

  readonly allInstrumentsData: Signal<InstrumentsByCategories> = toSignal(
    this.allInstrumentsData$,
    { initialValue: {} as InstrumentsByCategories });
}
