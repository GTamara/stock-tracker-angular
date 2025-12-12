import { TestBed } from '@angular/core/testing';
import { RequestedDataSubscriptionService } from './requested-data-subscriptions';

describe('RequestedDataSubscriptionService', () => {
  let service: RequestedDataSubscriptionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RequestedDataSubscriptionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
