import { TestBed } from '@angular/core/testing';

import { DashbordApiService } from './dashbord-api';

describe('DashbordApi', () => {
  let service: DashbordApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashbordApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
