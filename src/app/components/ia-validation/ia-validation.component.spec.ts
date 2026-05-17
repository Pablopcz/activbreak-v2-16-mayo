import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IaValidationComponent } from './ia-validation.component';

describe('IaValidationComponent', () => {
  let component: IaValidationComponent;
  let fixture: ComponentFixture<IaValidationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IaValidationComponent] // ✅ standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(IaValidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});