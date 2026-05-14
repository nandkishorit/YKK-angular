import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../api.services';
import { FormBuilder, FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-stock-forms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './stock-forms.component.html',
  styleUrl: './stock-forms.component.scss'
})
export class StockFormsComponent {
  depotCode: any;
  tableCode: any;
  itemData: any;
  stockForm!: FormGroup;
  constructor(private apiService: ApiService,private fb: FormBuilder,private router:Router){}

  ngOnInit(): void{
    this.getDepotData();
    this.getTableData();
    this.getItemData();
    this.stockForm = this.fb.group({
        DPTCRN:['',Validators.required],
        SRNORN: ['', Validators.required],
        SHSCRN:['',Validators.required],
        TRDTRN: ['', Validators.required],
        EMPCRN:['',Validators.required],
    });
    console.log('stockForm++++',this.stockForm );
  }
  goBack(){
    window.history.back();
  }
  getDepotData(){
    this.apiService.getDepotList().subscribe((data) =>{
      console.log('depotDta', data);
      this.depotCode = data.depotDetails;
    });
  }

  getTableData(){
    this.apiService.getTable().subscribe((data) =>{
      this.tableCode = data.TableDetails;
    });
  }

  getItemData(){
    this.apiService.getItem().subscribe((data) =>{
      this.itemData = data.itemDetails;
    });
  }

  onSubmit() {
    if (this.stockForm.valid) {
      
      const now = new Date();
      const formatDate = (date: Date) =>
        date.getFullYear().toString() +
        (date.getMonth() + 1).toString().padStart(2, '0') +
        date.getDate().toString().padStart(2, '0');

      const formatTime = (date: Date) =>
        date.getHours().toString().padStart(2, '0') +
        date.getMinutes().toString().padStart(2, '0') +
        date.getSeconds().toString().padStart(2, '0');

      const formValue = {
        ...this.stockForm.value,
        UIDCRN: 'ADMIN01', 
        PRGCRN: 'STOCK',
        DEVCRN: 'WEB',
        RADURN: formatDate(now),
        RADTRN: formatTime(now),
        RUPURN: formatDate(now),
        RUPTRN: formatTime(now)
      };

      console.log('Final Payload =====>', formValue);

      this.apiService.saveStocks(formValue).subscribe({
        next: (res) => {
          this.router.navigate(['/stocks']);
          this.stockForm.reset();
        },
        error: (err) => {
          console.error('Error creating stock:', err);
        }
      });
    }else{
      this.stockForm.markAllAsTouched();
    }

  }

}
