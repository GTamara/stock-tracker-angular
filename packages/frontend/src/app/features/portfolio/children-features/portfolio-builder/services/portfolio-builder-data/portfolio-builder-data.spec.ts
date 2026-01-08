import { TestBed } from '@angular/core/testing';

import { PortfolioBuilderDataService } from './portfolio-builder-data';

describe('PortfolioBuilderDataService', () => {
  let service: PortfolioBuilderDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioBuilderDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
