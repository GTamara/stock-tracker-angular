import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecoratedLink } from './decorated-link';

describe('DecoratedLink', () => {
  let component: DecoratedLink;
  let fixture: ComponentFixture<DecoratedLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecoratedLink]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DecoratedLink);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
