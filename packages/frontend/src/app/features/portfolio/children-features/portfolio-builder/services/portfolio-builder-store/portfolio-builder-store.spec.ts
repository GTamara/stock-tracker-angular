import { TestBed } from '@angular/core/testing';

import { PortfolioBuilderStoreService } from './portfolio-builder-store';

describe('PortfolioBuilderStoreService', () => {
  let service: PortfolioBuilderStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioBuilderStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
