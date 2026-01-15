import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewerMetricsGridComponent } from './viewer-metrics-grid';

describe('ViewerMetricsGridComponent', () => {
  let component: ViewerMetricsGridComponent;
  let fixture: ComponentFixture<ViewerMetricsGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewerMetricsGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewerMetricsGridComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
