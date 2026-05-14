import { Component } from '@angular/core';
import { FormBuilder, FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';
import { ApiService } from '../../api.services';

@Component({
  selector: 'app-depot-forms',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './depot-forms.component.html',
  styleUrl: './depot-forms.component.scss'
})
export class DepotFormsComponent {
   depotForm!: FormGroup;
   constructor(private apiService:ApiService, private fb: FormBuilder,private router:Router,
         private route: ActivatedRoute ){
   }

    ngOnInit(): void{
      this.depotForm = this.fb.group({
          DPTC03:['',Validators.required],
          DN1I03: ['',Validators.required],
          DA1A03:['',Validators.required],
          DA3A03:['',Validators.required],
          DA5A03:['',Validators.required]
      })
    }
    
  goBack(){
     window.history.back();
  }

  onSubmit() {
    if (this.depotForm.valid) {
      const formValue = {
        ...this.depotForm.value,
      };

      console.log('Final Payload =====>', formValue);

      this.apiService.saveDepots(formValue).subscribe({
        next: (res) => {
          this.router.navigate(['/depots']);
          this.depotForm.reset();
        },
        error: (err) => {
          console.error('Error creating stock:', err);
        }
      });
    }else{
      this.depotForm.markAllAsTouched();
    }
  }
}
