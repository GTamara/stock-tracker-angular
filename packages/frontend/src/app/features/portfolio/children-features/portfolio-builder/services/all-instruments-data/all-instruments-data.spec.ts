import { TestBed } from '@angular/core/testing';

import { AllInstrumentsDataService } from './all-instruments-data';

describe('AllInstrumentsData', () => {
  let service: AllInstrumentsDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AllInstrumentsDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
