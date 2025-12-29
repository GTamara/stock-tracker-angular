import { TestBed } from '@angular/core/testing';

import { MetricsStoreService } from './metrics-store';

describe('MetricsStore', () => {
  let service: MetricsStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MetricsStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
