import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { InstrumentsByCategories } from './types';

@Injectable({
  providedIn: 'root',
})
export class AllInstrumentsApiService {

  private readonly httpClient = inject(HttpClient);

  getAllInstruments(): Observable<InstrumentsByCategories> {
    return this.httpClient.get<InstrumentsByCategories>('/api/all-instruments-by-categories');
  }
}
