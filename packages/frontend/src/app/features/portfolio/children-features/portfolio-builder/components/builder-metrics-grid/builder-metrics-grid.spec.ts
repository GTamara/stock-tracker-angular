import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuilderMetricsGridComponent } from './builder-metrics-grid';

describe('MetricsGridComponent', () => {
  let component: BuilderMetricsGridComponent;
  let fixture: ComponentFixture<BuilderMetricsGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuilderMetricsGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuilderMetricsGridComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
