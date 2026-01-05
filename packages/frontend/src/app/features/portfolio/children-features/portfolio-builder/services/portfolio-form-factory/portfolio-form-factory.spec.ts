import { TestBed } from '@angular/core/testing';

import { PortfolioFormFactory } from './portfolio-form-factory';

describe('PortfolioFormFactory', () => {
  let service: PortfolioFormFactory;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioFormFactory);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
