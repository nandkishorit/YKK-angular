import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { ApiService } from '../../api.services';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';

@Component({
  selector: 'app-item-forms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-forms.component.html',
  styleUrl: './item-forms.component.scss'
})
export class ItemFormsComponent {
  itemForm!: FormGroup;
  constructor(private apiService:ApiService, private fb: FormBuilder,private router:Router,
      private route: ActivatedRoute ){

  }

  ngOnInit(): void{
    this.itemForm = this.fb.group({
        SRNOT0:['',Validators.required],
        ASCDT0: [''],
        PONOT0:['',Validators.required],
        POLNT0: ['', Validators.required],
        VNDCT0:['',Validators.required],
        PRVUT0:[''],
        PIVNT0: [''], 
        PIVUT0: [''], 
        ITMCT0: ['', Validators.required],
        IVTNT0:[''],
        COCNT0:[''],
        GRNNT0: [''], 
        RBATT0: [''], 
        RAATT0: [''], 
    });
  }
  goBack(){
     window.history.back();
  }
  onSubmit(){
   if (this.itemForm.valid) {
    const now = new Date();
    const formatDate = (date: Date) =>
        date.getFullYear().toString() +
        (date.getMonth() + 1).toString().padStart(2, '0') +
        date.getDate().toString().padStart(2, '0');

    const formatTime = (date: Date) =>
        date.getHours().toString().padStart(2, '0') +
        date.getMinutes().toString().padStart(2, '0') +
        date.getSeconds().toString().padStart(2, '0');

    let formValue = { ...this.itemForm.value, 
        UIDCRN: 'ADMIN01', 
        PRGCRN: 'STOCK',
        DEVCRN: 'WEB',
        RADURN: formatDate(now),
        RADTRN: formatTime(now),
        RUPURN: formatDate(now),
        RUPTRN: formatTime(now)
    };

    console.log('wordOrderValue-------',formValue);
    this.apiService.saveItems(formValue).subscribe({
      next: (res) => {
        this.router.navigate(['/items']);
        this.itemForm.reset();
      },
      error: (err) => {
        console.error('Error creating work order:', err);
      }
    });
    } else {
      this.itemForm.markAllAsTouched();
    }
  }
}
