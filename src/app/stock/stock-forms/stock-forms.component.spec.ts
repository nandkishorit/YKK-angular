import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockFormsComponent } from './stock-forms.component';

describe('StockFormsComponent', () => {
  let component: StockFormsComponent;
  let fixture: ComponentFixture<StockFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockFormsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
