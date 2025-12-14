import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketStatisticsComponent } from './market-statistics';

describe('MarketStatistics', () => {
  let component: MarketStatisticsComponent;
  let fixture: ComponentFixture<MarketStatisticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketStatisticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarketStatisticsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
