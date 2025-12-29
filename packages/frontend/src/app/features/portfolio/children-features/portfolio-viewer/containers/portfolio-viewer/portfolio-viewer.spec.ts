import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioViewerComponent } from './portfolio-viewer';

describe('PortfolioViewerComponent', () => {
  let component: PortfolioViewerComponent;
  let fixture: ComponentFixture<PortfolioViewerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioViewerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioViewerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
