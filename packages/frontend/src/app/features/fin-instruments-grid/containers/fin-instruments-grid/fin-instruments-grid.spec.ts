import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinInstrumentsGrid } from './fin-instruments-grid';

describe('FinInstrumentsGrid', () => {
  let component: FinInstrumentsGrid;
  let fixture: ComponentFixture<FinInstrumentsGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinInstrumentsGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinInstrumentsGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
