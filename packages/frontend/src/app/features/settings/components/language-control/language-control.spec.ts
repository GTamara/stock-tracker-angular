import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageControlComponent } from './language-control';

describe('LangControl', () => {
  let component: LanguageControlComponent;
  let fixture: ComponentFixture<LanguageControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LanguageControlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LanguageControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
