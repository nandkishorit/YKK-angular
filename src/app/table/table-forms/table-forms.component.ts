import { Component } from '@angular/core';
import { FormBuilder, FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';
import { ApiService } from '../../api.services';

@Component({
  selector: 'app-table-forms',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './table-forms.component.html',
  styleUrl: './table-forms.component.scss'
})
export class TableFormsComponent {
   tableForm!: FormGroup;
   constructor(private apiService:ApiService, private fb: FormBuilder,private router:Router,
         private route: ActivatedRoute ){
   }

   ngOnInit(): void{
     this.tableForm = this.fb.group({
          DGRC09:['',Validators.required],
          DDTC09: ['',Validators.required],
          CN1I09:['',Validators.required]
     })
   }
  
  goBack(){
     window.history.back();
  }
  onSubmit() {
    if (this.tableForm.valid) {
      const formValue = {
        ...this.tableForm.value,
      };

      console.log('Final Payload =====>', formValue);

      this.apiService.saveTables(formValue).subscribe({
        next: (res) => {
          this.router.navigate(['/tables']);
          this.tableForm.reset();
        },
        error: (err) => {
          console.error('Error creating stock:', err);
        }
      });
    } else{
      this.tableForm.markAllAsTouched();
    }
  }
}
