import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SvgDonutChartComponent } from './svg-donut-chart';

describe('SvgDonutChart', () => {
  let component: SvgDonutChartComponent;
  let fixture: ComponentFixture<SvgDonutChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvgDonutChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SvgDonutChartComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
