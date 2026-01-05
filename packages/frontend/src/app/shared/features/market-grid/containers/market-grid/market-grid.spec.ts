import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketGridComponent } from './market-grid';

describe('FinInstrumentsGrid', () => {
  let component: MarketGridComponent;
  let fixture: ComponentFixture<MarketGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarketGridComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
