import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketsLayout } from './markets-layout';

describe('MarketsLayout', () => {
  let component: MarketsLayout;
  let fixture: ComponentFixture<MarketsLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketsLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarketsLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
