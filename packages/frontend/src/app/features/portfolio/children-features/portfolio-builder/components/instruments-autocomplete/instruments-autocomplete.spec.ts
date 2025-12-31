import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstrumentsAutocompleteComponent } from './instruments-autocomplete';

describe('InstrumentsAutocompleteComponent', () => {
  let component: InstrumentsAutocompleteComponent;
  let fixture: ComponentFixture<InstrumentsAutocompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstrumentsAutocompleteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstrumentsAutocompleteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
