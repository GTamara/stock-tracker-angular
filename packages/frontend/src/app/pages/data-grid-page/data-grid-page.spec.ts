import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataGridPage } from './data-grid-page';

describe('DataGridPage', () => {
  let component: DataGridPage;
  let fixture: ComponentFixture<DataGridPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataGridPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataGridPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
