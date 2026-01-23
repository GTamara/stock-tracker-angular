import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndicatorComponent } from './indicator';

describe('Indicator', () => {
  let component: IndicatorComponent;
  let fixture: ComponentFixture<IndicatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndicatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndicatorComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
