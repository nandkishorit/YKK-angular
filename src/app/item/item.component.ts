import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.services';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';
import { FormGroup,FormBuilder,ReactiveFormsModule } from '@angular/forms';
import { debounce, debounceTime } from 'rxjs';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule, RouterModule,ReactiveFormsModule],
  templateUrl: './item.component.html',
  styleUrl: './item.component.scss'
})
export class ItemComponent {
  ItemsData: any[] = [];
  originalItemsData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  order: any;
  filterForm!: FormGroup;
  constructor(private apiService: ApiService,private router:Router,
    private route: ActivatedRoute,private fb:FormBuilder
  ){}

  ngOnInit(): void{
    this.getItemList();
    this.filterForm = this.fb.group({
          itemCode: [''],
      });
      this.filterForm.valueChanges
      .subscribe(val => {
        const now = new Date().toISOString();
        console.log('Triggered at:', now, 'Value:', val);
        this.applyFilters(val);
      });
  }

  getItemList(){
    this.apiService.getItem().subscribe((data) =>{
      console.log('data+++++12',data);
      this.ItemsData = data.itemDetails;
      this.originalItemsData = [...data.itemDetails];
    })
  }

  createItems(){
    this.router.navigate(['/items/create']);
    console.log('Create Items !!');
  }

 
  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    console.log('st+++', start);
    const end = start + this.itemsPerPage;
    console.log('end+++', end);
    return this.ItemsData.slice(start, end);
  }

  totalPages(): number {
    return Math.ceil(this.ItemsData.length / this.itemsPerPage);
  }

  changePage(page: number) {
    console.log('page++++',page);
    this.currentPage = page;
  }

  applyFilters(filters: any) {
    const search = (filters.itemCode || '').toLowerCase().trim();
    console.log('search value----', search);
    if (!search) {
      this.ItemsData = [...this.originalItemsData];
      return;
    }

    this.ItemsData = this.originalItemsData.filter((order: any) => {
    
    return (
      order.SRNOT0?.toLowerCase().includes(search) ||
      order.ASCDT0?.toLowerCase().includes(search) ||
      order.PONOT0?.toLowerCase().includes(search) ||
    
      order.VNDCT0?.toLowerCase().includes(search) ||
      order.PIVNT0?.toLowerCase().includes(search) 
    );
  });
  }

}
