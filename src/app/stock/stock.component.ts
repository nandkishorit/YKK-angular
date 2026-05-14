import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.services';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';
import { FormGroup,FormBuilder,ReactiveFormsModule } from '@angular/forms';
import { debounce, debounceTime } from 'rxjs';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.scss'
})
export class StockComponent {
  stockList: any[] = [];
  originalstockList: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  order: any;
  filterForm!: FormGroup;
  constructor(private apiService: ApiService, private router:Router,
      private route: ActivatedRoute, private fb:FormBuilder){}

  ngOnInit(): void{
    this.getStockList();
    this.filterForm = this.fb.group({
          stockCode: [''],
    });
    this.filterForm.valueChanges
    .subscribe(val => {
      const now = new Date().toISOString();
      console.log('Triggered at:', now, 'Value:', val);
      this.applyFilters(val);
    });
  }

  getStockList(){
    this.apiService.getStockList().subscribe((data) =>{
      this.stockList = data.stockDetails
      this.originalstockList = [...data.stockDetails];
    })
  }
  createStocks(){
    this.router.navigate(['/stocks/create']);
  }

  get paginatedData() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      console.log('st+++', start);
      const end = start + this.itemsPerPage;
      console.log('end+++', end);
      return this.stockList.slice(start, end);
  }

  totalPages(): number {
    return Math.ceil(this.stockList.length / this.itemsPerPage);
  }

  changePage(page: number) {
    console.log('page++++',page);
    this.currentPage = page;
  }

  applyFilters(filters: any) {
  const search = (filters.stockCode || '').toLowerCase().trim();
  console.log('search value----', search);
  if (!search) {
    this.stockList = [...this.originalstockList];
    return;
  }

  this.stockList = this.originalstockList.filter((order: any) => {
  
  return (
    order.DPTCRN?.toLowerCase().includes(search) ||
    order.SRNORN?.toLowerCase().includes(search) ||
    order.SHSCRN?.toLowerCase().includes(search) ||
    order.EMPCRN?.toLowerCase().includes(search) 
    
  );
});
}
}
