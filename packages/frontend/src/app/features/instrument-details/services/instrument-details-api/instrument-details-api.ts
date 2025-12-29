import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

type InstrumentDetails = {}

@Injectable({ providedIn: 'root' })
export class InstrumentDetailsService {
  getDetails(symbol: string): Observable<InstrumentDetails> {
    return new Observable<InstrumentDetails>();
    // Загружает marketCap, дивиденды, аналитику и т.д.
    // Для отдельной страницы деталей инструмента
  }
}
