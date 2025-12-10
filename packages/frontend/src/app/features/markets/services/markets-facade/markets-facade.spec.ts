import { TestBed } from '@angular/core/testing';
import { MarketsFacadeService } from './markets-facade';

describe('MarketsFacadeService', () => {
  let service: MarketsFacadeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MarketsFacadeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
