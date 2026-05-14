import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemFormsComponent } from './item-forms.component';

describe('ItemFormsComponent', () => {
  let component: ItemFormsComponent;
  let fixture: ComponentFixture<ItemFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemFormsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
