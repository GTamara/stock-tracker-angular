import { TestBed } from '@angular/core/testing';

import { PortfolioBuilderFormService } from './portfolio-builder-form-service';

describe('PortfolioBuilderFormService', () => {
  let service: PortfolioBuilderFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioBuilderFormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
