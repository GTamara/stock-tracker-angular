import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstrumentsAutocomplete } from './instruments-autocomplete';

describe('InstrumentsAutocomplete', () => {
  let component: InstrumentsAutocomplete;
  let fixture: ComponentFixture<InstrumentsAutocomplete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstrumentsAutocomplete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstrumentsAutocomplete);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
