import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinInstrumentCard } from './fin-instrument-card';

describe('FinInstrumentCard', () => {
  let component: FinInstrumentCard;
  let fixture: ComponentFixture<FinInstrumentCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinInstrumentCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinInstrumentCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
