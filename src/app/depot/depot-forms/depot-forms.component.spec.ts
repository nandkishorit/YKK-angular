import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepotFormsComponent } from './depot-forms.component';

describe('DepotFormsComponent', () => {
  let component: DepotFormsComponent;
  let fixture: ComponentFixture<DepotFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepotFormsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepotFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
