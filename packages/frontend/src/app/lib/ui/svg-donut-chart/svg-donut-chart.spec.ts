import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SvgDonutChart } from './svg-donut-chart';

describe('SvgDonutChart', () => {
  let component: SvgDonutChart;
  let fixture: ComponentFixture<SvgDonutChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvgDonutChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SvgDonutChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
