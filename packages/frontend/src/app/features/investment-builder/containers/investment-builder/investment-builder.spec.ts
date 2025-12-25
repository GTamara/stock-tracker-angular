import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestmentBuilderComponent } from './investment-builder';

describe('InvestmentBuilderComponent', () => {
  let component: InvestmentBuilderComponent;
  let fixture: ComponentFixture<InvestmentBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvestmentBuilderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvestmentBuilderComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
