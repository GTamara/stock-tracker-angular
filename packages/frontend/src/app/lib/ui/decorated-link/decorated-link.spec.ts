import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecoratedLinkComponent } from './decorated-link';

describe('DecoratedLink', () => {
  let component: DecoratedLinkComponent;
  let fixture: ComponentFixture<DecoratedLinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecoratedLinkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DecoratedLinkComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
