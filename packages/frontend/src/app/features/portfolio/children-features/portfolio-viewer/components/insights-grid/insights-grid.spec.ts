import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightsGridComponent } from './insights-grid';

describe('InsightsGrid', () => {
  let component: InsightsGridComponent;
  let fixture: ComponentFixture<InsightsGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsightsGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsightsGridComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
