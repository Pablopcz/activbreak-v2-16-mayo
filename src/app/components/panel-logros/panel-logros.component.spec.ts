import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelLogrosComponent } from './panel-logros.component';

describe('PanelLogrosComponent', () => {
  let component: PanelLogrosComponent;
  let fixture: ComponentFixture<PanelLogrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelLogrosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PanelLogrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
