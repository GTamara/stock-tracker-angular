import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstrumentCardItem } from './instrument-card-item';

describe('InstrumentCardItem', () => {
  let component: InstrumentCardItem;
  let fixture: ComponentFixture<InstrumentCardItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstrumentCardItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstrumentCardItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
