import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioMenu } from './portfolio-menu';

describe('PortfolioMenu', () => {
  let component: PortfolioMenu;
  let fixture: ComponentFixture<PortfolioMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
