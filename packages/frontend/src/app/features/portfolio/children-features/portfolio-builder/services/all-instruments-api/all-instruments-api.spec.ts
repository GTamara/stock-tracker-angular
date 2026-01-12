import { TestBed } from '@angular/core/testing';

import { AllInstrumentsApiService } from './all-instruments-api';

describe('AllInstrumentsApiService', () => {
  let service: AllInstrumentsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AllInstrumentsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
