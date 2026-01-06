import { TestBed } from '@angular/core/testing';

import { PortfoloViewerDataService } from './portfolio-viewer-data';

describe('PortfoloViewerDataService', () => {
  let service: PortfoloViewerDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfoloViewerDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
