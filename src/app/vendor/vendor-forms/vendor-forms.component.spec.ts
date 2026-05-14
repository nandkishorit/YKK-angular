import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorFormsComponent } from './vendor-forms.component';

describe('VendorFormsComponent', () => {
  let component: VendorFormsComponent;
  let fixture: ComponentFixture<VendorFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VendorFormsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VendorFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
