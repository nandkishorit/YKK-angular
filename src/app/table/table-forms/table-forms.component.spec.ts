import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableFormsComponent } from './table-forms.component';

describe('TableFormsComponent', () => {
  let component: TableFormsComponent;
  let fixture: ComponentFixture<TableFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableFormsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
