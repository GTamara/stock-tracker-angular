import { TestBed } from '@angular/core/testing';

import { FavoritesApiService } from './favorites-api';

describe('FavoritesApi', () => {
  let service: FavoritesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
