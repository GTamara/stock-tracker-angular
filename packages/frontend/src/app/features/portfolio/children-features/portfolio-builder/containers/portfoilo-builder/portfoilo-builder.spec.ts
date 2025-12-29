import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioBuilderComponent } from './portfoilo-builder';

describe('InvestmentBuilderComponent', () => {
  let component: PortfolioBuilderComponent;
  let fixture: ComponentFixture<PortfolioBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioBuilderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioBuilderComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
