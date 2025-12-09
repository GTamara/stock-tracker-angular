import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketTab } from './market-tab';

describe('MarketTab', () => {
  let component: MarketTab;
  let fixture: ComponentFixture<MarketTab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketTab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarketTab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
