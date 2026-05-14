import { Component } from '@angular/core';
import { FormBuilder, FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { ApiService } from '../../api.services';
import { Router,ActivatedRoute,RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vendor-forms',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './vendor-forms.component.html',
  styleUrl: './vendor-forms.component.scss'
})
export class VendorFormsComponent {
   vendorForm!: FormGroup; 
   
   constructor(private apiService: ApiService,private fb: FormBuilder,
     private router:Router,private route: ActivatedRoute){
   }
   ngOnInit(): void{
     this.vendorForm = this.fb.group({
          VNDC39:['',Validators.required],
          FL1I39: ['',Validators.required],
          FL2I39:[''],
          CA1A39: ['',Validators.required],
          CA2A39:[''],
          CCIT39:[''],
          CZPC39:[''],
          CTLN39:[''],
          CEMA39:['',[Validators.required, Validators.email]],
          CCUC39:['',Validators.required],
          CRGC39:['',Validators.required],
      });
      console.log('vendorForm++++',this.vendorForm );
    }
    goBack(){
      window.history.back();
    }

  onSubmit() {
    if (this.vendorForm.valid) {
      console.log('vandor_+++',this.vendorForm.value);
      const formValue = {
        ...this.vendorForm.value,
      };
      
      console.log('Final Payload =====>', formValue);

      this.apiService.saveVendors(formValue).subscribe({
        next: (res) => {
          this.router.navigate(['/vendors']);
          this.vendorForm.reset();
        },
        error: (err) => {
          console.error('Error creating stock:', err);
        }
      });
    }else {
      this.vendorForm.markAllAsTouched();
    }
  }

  get email() {
    return this.vendorForm.get('CEMA39');
  }

}


